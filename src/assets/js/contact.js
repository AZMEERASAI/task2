const form = document.getElementById('contactForm');
const alertBox = document.getElementById('formAlert');

if (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !message) {
      showAlert('Please complete all fields.', 'danger');
      return;
    }

    showAlert('Thanks, your message was sent (simulated).', 'success');
    form.reset();
    console.log({ name, email, message });
  });
}

function showAlert(text, type) {
  if (!alertBox) return;
  alertBox.className = 'alert mt-3 alert-' + type;
  alertBox.textContent = text;
  alertBox.classList.remove('d-none');
}
