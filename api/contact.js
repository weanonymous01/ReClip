module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.statusCode = 405;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify({ ok: false, message: 'Method not allowed' }));
    return;
  }

  let body = req.body;
  if (!body || typeof body === 'string') {
    try {
      body = body ? JSON.parse(body) : {};
    } catch {
      body = {};
    }
  }

  const name = String(body.name || '').trim();
  const email = String(body.email || '').trim();
  const topic = String(body.topic || 'Support').trim();
  const message = String(body.message || '').trim();

  if (!name || !email || !message) {
    res.statusCode = 400;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify({ ok: false, message: 'Name, email, and message are required.' }));
    return;
  }

  const web3formsKey = process.env.WEB3FORMS_KEY;
  if (web3formsKey) {
    try {
      const upstream = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: web3formsKey,
          subject: `Reclip Contact: ${topic}`,
          from_name: name,
          email,
          topic,
          message,
        }),
      });
      const data = await upstream.json();
      res.statusCode = upstream.ok && data.success ? 200 : 502;
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.end(JSON.stringify({ ok: Boolean(upstream.ok && data.success), message: data.message || '' }));
      return;
    } catch (err) {
      res.statusCode = 502;
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.end(JSON.stringify({ ok: false, message: 'Email service unavailable.' }));
      return;
    }
  }

  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    try {
      const upstream = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: process.env.RESEND_FROM || 'Reclip Contact <onboarding@resend.dev>',
          to: ['owltech.in@gmail.com'],
          reply_to: email,
          subject: `Reclip Contact: ${topic}`,
          text: `Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\n${message}`,
        }),
      });
      const data = await upstream.json();
      res.statusCode = upstream.ok ? 200 : 502;
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.end(JSON.stringify({ ok: upstream.ok, message: data.message || '' }));
      return;
    } catch {
      res.statusCode = 502;
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.end(JSON.stringify({ ok: false, message: 'Email service unavailable.' }));
      return;
    }
  }

  res.statusCode = 503;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify({ ok: false, configured: false }));
};
