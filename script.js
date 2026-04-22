// Theme Toggle
const toggle = document.getElementById('theme-toggle');
const html = document.documentElement;
toggle.addEventListener('click', () => {
    const isDark = html.getAttribute('data-theme') === 'dark';
    html.setAttribute('data-theme', isDark ? 'light' : 'dark');
    toggle.textContent = isDark ? '🌙 Dark' : '☀ Light';
});

// Hamburger
document.getElementById('hamburger').addEventListener('click', () => {
    document.getElementById('nav-links').classList.toggle('open');
});

// Intersection Observer for fade-up
const fadeEls = document.querySelectorAll('.fade-up');
const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); } });
}, { threshold: 0.12 });
fadeEls.forEach(el => obs.observe(el));

// Skill bar animation
const skillFills = document.querySelectorAll('.skill-fill');
const skillObs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            const fill = e.target;
            const width = fill.getAttribute('data-width');
            fill.style.transform = `scaleX(${width})`;
            fill.classList.add('animated');
        }
    });
}, { threshold: 0.3 });
skillFills.forEach(el => skillObs.observe(el));

// Initialize EmailJS (replace 'YOUR_PUBLIC_KEY' with your actual public key from EmailJS)
emailjs.init('YOUR_PUBLIC_KEY');

// Form submit
async function handleSubmit() {
    const name = document.getElementById('f-name').value.trim();
    const email = document.getElementById('f-email').value.trim();
    const service = document.getElementById('f-service').value || 'Not specified';
    const msg = document.getElementById('f-message').value.trim();
    const fileInput = document.getElementById('f-file');

    if (!name || !email || !msg) {
        alert('Please fill in all required fields.');
        return;
    }

    try {
        // Prepare template parameters
        const templateParams = {
            to_email: 'oladeporiliwan@gmail.com',
            from_name: name,
            from_email: email,
            service: service,
            message: msg
        };

        // Handle file upload if present
        if (fileInput.files.length > 0) {
            const file = fileInput.files[0];
            const reader = new FileReader();
            reader.onload = async function (e) {
                templateParams.attachment = {
                    filename: file.name,
                    content: e.target.result.split(',')[1], // Get base64 content
                    type: file.type
                };
                await sendEmail(templateParams);
            };
            reader.readAsDataURL(file);
        } else {
            await sendEmail(templateParams);
        }
    } catch (error) {
        console.error('Error:', error);
        alert('An error occurred. Please try again or contact directly via WhatsApp.');
    }
}

async function sendEmail(templateParams) {
    try {
        await emailjs.send('service_portfolio', 'template_portfolio', templateParams);
        document.getElementById('form-wrap').style.display = 'none';
        document.getElementById('form-success').style.display = 'block';
        // Reset form
        document.getElementById('f-name').value = '';
        document.getElementById('f-email').value = '';
        document.getElementById('f-service').value = '';
        document.getElementById('f-message').value = '';
        document.getElementById('f-file').value = '';
    } catch (error) {
        console.error('EmailJS Error:', error);
        alert('Failed to send message. Please try WhatsApp for faster response.');
    }
}

// Nav active state
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(s => { if (window.scrollY >= s.offsetTop - 100) current = s.id; });
    navLinks.forEach(a => {
        a.style.color = a.getAttribute('href') === `#${current}` ? 'var(--gold)' : '';
    });
});
