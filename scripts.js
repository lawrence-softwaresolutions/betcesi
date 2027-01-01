/* ============================================================
   BETCESI - MAIN JAVASCRIPT
   ============================================================ */

// Mobile menu open / close
document.addEventListener('DOMContentLoaded', function () {

    var menuBtn = document.getElementById('menuBtn');
    var navLinks = document.getElementById('navLinks');

    if (menuBtn && navLinks) {
        menuBtn.addEventListener('click', function () {
            navLinks.classList.toggle('active');
        });

        navLinks.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () {
                navLinks.classList.remove('active');
            });
        });
    }

    function setStatus(el, msg, type) {
        if (!el) return;
        el.textContent = msg;
        el.className = 'form-status ' + (type || '');
    }

    function openWhatsApp(name, message) {
        var text = 'Hello BETCESI, my name is ' + name + '. ' + message;
        var phone = '256703333191';
        window.open('https://wa.me/' + phone + '?text=' + encodeURIComponent(text), '_blank');
    }

    // Contact form -> POST to backend, fallback to WhatsApp
    var form = document.getElementById('contactForm');
    if (form) {
        form.addEventListener('submit', async function (e) {
            e.preventDefault();

            var name = document.getElementById('cName').value.trim();
            var message = document.getElementById('cMessage').value.trim();
            var emailEl = document.getElementById('cEmail');
            var phoneEl = document.getElementById('cPhone');
            var email = emailEl ? emailEl.value.trim() : '';
            var phone = phoneEl ? phoneEl.value.trim() : '';
            var statusEl = document.getElementById('formStatus');
            var submitBtn = form.querySelector('button[type="submit"]');

            if (!name || !message) {
                setStatus(statusEl, 'Please enter your name and message.', 'error');
                return;
            }

            setStatus(statusEl, 'Sending your message...', 'pending');
            if (submitBtn) submitBtn.disabled = true;

            try {
                var res = await fetch('/api/contact', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ name: name, message: message, email: email, phone: phone })
                });
                var data = await res.json().catch(function () { return {}; });
                if (!res.ok || !data.ok) {
                    throw new Error(data.error || 'Request failed');
                }
                setStatus(statusEl, data.message || 'Thank you for contacting Beyond Tomorrow Child Education Support Initiative (BETCESI). We have received your message and we shall contact you soon.', 'success');
                form.reset();
            } catch (err) {
                // Fallback: open WhatsApp if backend is not reachable (e.g. static hosting)
                openWhatsApp(name, message);
                setStatus(statusEl, 'Thank you for contacting Beyond Tomorrow Child Education Support Initiative (BETCESI). WhatsApp has opened so we can receive your message. We shall contact you soon.', 'success');
                form.reset();
            } finally {
                if (submitBtn) submitBtn.disabled = false;
            }
        });
    }

    // Donate interest form -> POST to backend
    var donateForm = document.getElementById('donateForm');
    if (donateForm) {
        donateForm.addEventListener('submit', async function (e) {
            e.preventDefault();
            var name = document.getElementById('dName').value.trim();
            var contact = document.getElementById('dContact').value.trim();
            var pledge = document.getElementById('dPledge').value.trim();
            var statusEl = document.getElementById('donateStatus');
            var submitBtn = donateForm.querySelector('button[type="submit"]');

            if (!name || !contact) {
                setStatus(statusEl, 'Please enter your name and contact details.', 'error');
                return;
            }

            setStatus(statusEl, 'Sending...', 'pending');
            if (submitBtn) submitBtn.disabled = true;

            try {
                var res = await fetch('/api/donate-interest', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ name: name, contact: contact, pledge: pledge })
                });
                var data = await res.json().catch(function () { return {}; });
                if (!res.ok || !data.ok) {
                    throw new Error(data.error || 'Request failed');
                }
                setStatus(statusEl, data.message || 'Thank you for contacting Beyond Tomorrow Child Education Support Initiative (BETCESI). We have received your pledge and we shall contact you soon.', 'success');
                donateForm.reset();
            } catch (err) {
                // Fallback to WhatsApp
                var text = 'Hello BETCESI, my name is ' + name + '. I would like to support. Contact: ' + contact + (pledge ? '. ' + pledge : '');
                window.open('https://wa.me/256703333191?text=' + encodeURIComponent(text), '_blank');
                setStatus(statusEl, 'Thank you for contacting Beyond Tomorrow Child Education Support Initiative (BETCESI). WhatsApp has opened so we can receive your pledge. We shall contact you soon.', 'success');
                donateForm.reset();
            } finally {
                if (submitBtn) submitBtn.disabled = false;
            }
        });
    }
});
