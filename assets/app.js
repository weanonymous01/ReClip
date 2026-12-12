(function () {
  var siteHeader = document.getElementById('site-header');
  var heroSection = document.getElementById('cloud-ledge-home');
  function updateHeaderTheme() {
    if (!siteHeader || !heroSection) return;
    var headerH = siteHeader.offsetHeight || 64;
    var rect = heroSection.getBoundingClientRect();
    siteHeader.setAttribute('data-theme', rect.bottom <= headerH + 4 ? 'light' : 'dark');
  }
  if (siteHeader && heroSection) {
    updateHeaderTheme();
    window.addEventListener('scroll', updateHeaderTheme, { passive: true });
    window.addEventListener('resize', updateHeaderTheme);
  }

  var lenBtns = document.querySelectorAll('.clip-len-btn');
  lenBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      lenBtns.forEach(function (b) {
        b.classList.remove('bg-primary', 'text-on-primary');
        b.classList.add('bg-surface-subtle', 'text-on-surface-muted');
      });
      btn.classList.remove('bg-surface-subtle', 'text-on-surface-muted');
      btn.classList.add('bg-primary', 'text-on-primary');
    });
  });

  var menuBtn = document.getElementById('mobile-menu-btn');
  var mobileNav = document.getElementById('mobile-nav');
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener('click', function () {
      var isHidden = mobileNav.hidden;
      mobileNav.hidden = !isHidden;
      menuBtn.setAttribute('aria-expanded', String(isHidden));
    });
    document.querySelectorAll('.mobile-nav-link').forEach(function (link) {
      link.addEventListener('click', function () {
        mobileNav.hidden = true;
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  var modal = document.getElementById('demo-modal');
  var openBtn = document.getElementById('watch-demo-btn');
  var closeBtn = document.getElementById('close-demo-btn');
  if (openBtn && modal && closeBtn) {
    openBtn.addEventListener('click', function () { modal.hidden = false; });
    closeBtn.addEventListener('click', function () { modal.hidden = true; });
    modal.addEventListener('click', function (e) {
      if (e.target === modal) modal.hidden = true;
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !modal.hidden) modal.hidden = true;
    });
  }

  var contactForm = document.getElementById('contact-form');
  var contactSuccess = document.getElementById('contact-success');
  var contactError = document.getElementById('contact-error');
  var contactErrorText = document.getElementById('contact-error-text');
  var contactMailto = document.getElementById('contact-mailto-link');
  var contactSubmit = document.getElementById('contact-submit');

  function fetchWithTimeout(url, options, timeoutMs) {
    var controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    var timer = controller ? window.setTimeout(function () { controller.abort(); }, timeoutMs) : null;
    var opts = Object.assign({}, options, controller ? { signal: controller.signal } : {});
    return fetch(url, opts).finally(function () {
      if (timer) window.clearTimeout(timer);
    });
  }

  if (contactForm && contactSuccess) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      contactSuccess.hidden = true;
      if (contactError) contactError.hidden = true;

      var name = (document.getElementById('contact-name') || {}).value || '';
      var email = (document.getElementById('contact-email') || {}).value || '';
      var topic = (document.getElementById('contact-topic') || {}).value || 'Support';
      var message = (document.getElementById('contact-message') || {}).value || '';

      var subject = 'Reclip Contact: ' + topic;
      var bodyText = 'Name: ' + name + '\nEmail: ' + email + '\nTopic: ' + topic + '\n\n' + message;
      if (contactMailto) {
        contactMailto.href =
          'mailto:owltech.in@gmail.com?subject=' +
          encodeURIComponent(subject) +
          '&body=' +
          encodeURIComponent(bodyText);
      }

      if (contactSubmit) {
        contactSubmit.disabled = true;
        contactSubmit.textContent = 'Sending...';
      }

      var payload = {
        name: name,
        email: email,
        topic: topic,
        message: message
      };

      fetchWithTimeout('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(payload)
      }, 4500)
        .then(function (res) {
          return res.json().catch(function () { return {}; }).then(function (data) {
            return { ok: res.ok && data.ok, configured: data.configured !== false, data: data };
          });
        })
        .catch(function () {
          return { ok: false, configured: false, data: {} };
        })
        .then(function (apiResult) {
          if (apiResult.ok) {
            contactSuccess.hidden = false;
            contactForm.reset();
            return;
          }
          if (apiResult.configured) {
            throw new Error((apiResult.data && apiResult.data.message) || 'Could not deliver message.');
          }
          return fetchWithTimeout('https://formsubmit.co/ajax/owltech.in@gmail.com', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Accept': 'application/json'
            },
            body: JSON.stringify({
              name: name,
              email: email,
              topic: topic,
              message: message,
              _subject: subject,
              _replyto: email,
              _template: 'table'
            })
          }, 4500)
            .then(function (res) {
              return res.json().catch(function () { return {}; }).then(function (data) {
                return { ok: res.ok && (data.success === 'true' || data.success === true), data: data };
              });
            })
            .then(function (fsResult) {
              if (fsResult.ok) {
                contactSuccess.hidden = false;
                contactForm.reset();
              } else {
                throw new Error((fsResult.data && fsResult.data.message) || '');
              }
            });
        })
        .catch(function (err) {
          if (contactErrorText && err && err.message && err.name !== 'AbortError' && err.message !== 'Failed to fetch') {
            contactErrorText.textContent = err.message;
          }
          if (contactError) contactError.hidden = false;
        })
        .finally(function () {
          if (contactSubmit) {
            contactSubmit.disabled = false;
            contactSubmit.textContent = 'Send message';
          }
        });
    });
  }
})();
