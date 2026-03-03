// ReSpace - Admin Login

const ADMIN_USER = 'admin';
const ADMIN_PASS = 'FreakyFranklin';

document.addEventListener('DOMContentLoaded', function() {
    if (sessionStorage.getItem('respace_admin') === 'true') {
        window.location.href = 'admin.html';
        return;
    }

    const form = document.getElementById('login-form');
    const errorEl = document.getElementById('login-error');

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const username = document.getElementById('username').value.trim();
        const password = document.getElementById('password').value;

        if (username === ADMIN_USER && password === ADMIN_PASS) {
            sessionStorage.setItem('respace_admin', 'true');
            window.location.href = 'admin.html';
        } else {
            errorEl.textContent = 'Invalid username or password.';
            errorEl.classList.remove('hidden');
        }
    });
});
