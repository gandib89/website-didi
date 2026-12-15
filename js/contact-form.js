/*
 * Contact form: sends the inquiry to Formspree and shows a success/error message.
 */
(function () {
    const FORMSPREE_URL = 'https://formspree.io/f/mvgbzdyy';
    const CONTACT_EMAIL = 'dctbangkok@gmail.com';

    const form = document.getElementById('contactForm');
    const submitBtn = document.getElementById('submitBtn');
    const formMessage = document.getElementById('formMessage');

    function showMessage(text, type) {
        formMessage.textContent = text;
        formMessage.className = 'form-message ' + type;
        formMessage.style.display = 'block';
    }

    form.addEventListener('submit', async event => {
        event.preventDefault();

        const data = Object.fromEntries(new FormData(form));

        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';

        try {
            const response = await fetch(FORMSPREE_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify(data)
            });

            if (!response.ok) {
                throw new Error('Failed to send inquiry');
            }

            showMessage('Thank you! Your inquiry has been sent successfully. We\'ll get back to you within 24 hours to discuss your training needs. If you do not get a message within 24 hours, please contact us at ' + CONTACT_EMAIL, 'success');
            form.reset();
        } catch (error) {
            showMessage('Sorry, there was an error sending your inquiry. Please try contacting us directly via email at ' + CONTACT_EMAIL, 'error');
        } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Send Inquiry';
        }
    });
})();
