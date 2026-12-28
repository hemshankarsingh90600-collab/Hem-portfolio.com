// Mobile Menu Toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Form Submission Handling
const leadForm = document.getElementById('leadForm');
const formMessage = document.getElementById('formMessage');

leadForm.addEventListener('submit', function(e) {
    e.preventDefault(); // पेज को रीलोड होने से रोकता है

    const name = document.getElementById('userName').value;
    
    formMessage.textContent = `धन्यवाद ${name}! आपका संदेश हमें मिल गया है। हम जल्द ही संपर्क करेंगे।`;
    
    // फॉर्म को खाली करें
    leadForm.reset();
});
