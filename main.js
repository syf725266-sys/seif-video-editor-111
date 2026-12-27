(() => {
  const targets = document.querySelectorAll(
    'section:not(.hero) .section-head, .work, .about-grid > *, .service, .contact-inner'
  );
  targets.forEach((el) => el.classList.add('reveal-ready'));

  if (!('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });

  targets.forEach((el) => observer.observe(el));
})();

// Send contact messages to the Node.js backend.
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const status = document.getElementById('formStatus');
    const submit = contactForm.querySelector('button[type="submit"]');
    const formData = new FormData(contactForm);
    const payload = Object.fromEntries(formData.entries());
    status.textContent = 'جاري إرسال رسالتك...';
    submit.disabled = true;
    try {
      const response = await fetch('/api/contact', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'تعذر إرسال الرسالة');
      status.textContent = 'وصلت رسالتك بنجاح. شكرًا لتواصلك!';
      contactForm.reset();
    } catch (error) {
      status.textContent = 'الإرسال متاح عند تشغيل الموقع مع الـBackend. يمكنك التواصل عبر واتساب حاليًا.';
    } finally { submit.disabled = false; }
  });
}
