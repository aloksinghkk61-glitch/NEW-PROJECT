// ===== Feature 1: dark / light mode button =====
const themeBtn = document.getElementById('theme-toggle');

function toggleTheme() {
  document.body.classList.toggle('dark');
  const isDark = document.body.classList.contains('dark');
  themeBtn.textContent = isDark ? 'Light mode' : 'Dark mode';
}
themeBtn.addEventListener('click', toggleTheme);

// ===== Feature 2: contact form check (email) =====
const form = document.getElementById('contact-form');
const emailInput = document.getElementById('email');
const emailError = document.getElementById('email-error');
const formStatus = document.getElementById('form-status');
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function checkEmail(value) {
  const email = value.trim();
  if (email === '') {
    return 'Please enter your email address.';
  }
  if (!emailPattern.test(email)) {
    return 'Please enter a valid email, for example name@example.com.';
  }
  return '';
}

form.addEventListener('submit', function (event) {
  event.preventDefault();               // stop the page from reloading
  const message = checkEmail(emailInput.value);
  emailError.textContent = message;
  emailInput.classList.toggle('invalid', message !== '');
  formStatus.textContent = message === '' ? 'Thank you! Your message is ready to send.' : '';
});

// ===== Feature 3: back to top button =====
const backBtn = document.getElementById('back-to-top');

window.addEventListener('scroll', function () {
  backBtn.classList.toggle('show', window.scrollY > 300);
});
backBtn.addEventListener('click', function () {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
