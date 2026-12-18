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

    // Contact form -> opens WhatsApp automatically
    var form = document.getElementById('contactForm');

    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();

            var name = document.getElementById('cName').value.trim();
            var message = document.getElementById('cMessage').value.trim();

            var text = 'Hello BETCESI, my name is ' + name + '. ' + message;

            // CHANGE THIS NUMBER to your WhatsApp number
            var phone = '256703333191';

            window.open('https://wa.me/' + phone + '?text=' + encodeURIComponent(text), '_blank');
        });
    }
});