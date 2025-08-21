// Handle submit
const form = document.getElementById('loginForm');
const msg  = document.getElementById('message');
const user = document.getElementById('username');
const pass = document.getElementById('password');
const toggle = document.getElementById('togglePwd');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const u = user.value.trim();
  const p = pass.value;

  // Simple front-end validation
  if (!u || !p) {
    showMessage('Please enter both username and password.', 'err');
    return;
  }

  // Demo success (replace with real auth later)
  showMessage(`Welcome, ${u}! 🎉`, 'ok');

  // Optional: clear fields
  // form.reset();
});

function showMessage(text, type){
  msg.textContent = text;
  msg.className = `message ${type}`;
}

// Show/Hide password
toggle.addEventListener('click', () => {
  const isHidden = pass.getAttribute('type') === 'password';
  pass.setAttribute('type', isHidden ? 'text' : 'password');
  toggle.setAttribute('aria-label', isHidden ? 'Hide password' : 'Show password');
});
