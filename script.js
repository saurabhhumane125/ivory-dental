document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.querySelector('.menu-toggle');
    const mobileMenu = document.querySelector('.mobile-menu');

    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener('click', () => {
            mobileMenu.classList.toggle('active');
        });

        // Close menu when clicking a link
        const links = mobileMenu.querySelectorAll('a');
        links.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('active');
            });
        });
    }

    // Appointment Form WhatsApp Integration
    const appointmentForm = document.getElementById('appointment-form');
    if (appointmentForm) {
        appointmentForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('booking-name').value;
            const phone = document.getElementById('booking-phone').value;
            const treatment = document.getElementById('booking-treatment').value;
            const date = document.getElementById('booking-date').value;
            const time = document.getElementById('booking-time').value;
            
            // Format phone number and booking details
            const whatsappNumber = "917977184633"; // Replace with actual clinic number
            
            const message = `*New Appointment Request*\n\n*Name:* ${name}\n*Phone:* ${phone}\n*Treatment:* ${treatment}\n*Preferred Date:* ${date}\n*Preferred Time:* ${time}`;
            
            const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
            
            window.location.href = whatsappUrl;
        });
    }
});
