document.addEventListener('DOMContentLoaded', function() {

    // --- Sticky Header on Scroll ---
    const header = document.querySelector('.main-header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.backgroundColor = 'rgba(255, 255, 255, 1)';
        } else {
            header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
        }
    });

    // --- Contact Form Submission ---
    const contactForm = document.getElementById('contact-form');

    contactForm.addEventListener('submit', function(event) {
        // Prevent the default form submission (which reloads the page)
        event.preventDefault();

        // Get the form data
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const company = document.getElementById('company').value;
        const message = document.getElementById('message').value;

        // --- In a real application, you would send this data to a server ---
        // For this example, we'll just show a success message.
        alert(`Thank you, ${name}! Your message has been received. We will get back to you at ${email} shortly.`);
        
        // Optionally, you can clear the form fields after submission
        contactForm.reset();
    });

});