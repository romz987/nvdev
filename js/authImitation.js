const loginForm = document.querySelector('#login-form');

const authData = {
  login: 'admin',
  password: 'admin-admin',
  isValid(formData) {
    return (
      formData.get('login') === this.login &&
      formData.get('password') === this.password
    );
  },
};

function login(e) {
  e.preventDefault();
  const formData = new FormData(loginForm);
  if (authData.isValid(formData)) {
    console.log('you are logined!')
    localStorage.setItem('nvdev.isAuth', 'true')
  }
}

export function logout() {
  localStorage.removeItem('nvdev.isAuth')
}

export function isAuthenticated() {
  return localStorage.getItem('nvdev.isAuth') === 'true'
}

/* ==========================================================================
   Activate scripts
   ========================================================================== */

function initAuthImitation() {
  if (loginForm) {
    loginForm.addEventListener('submit', login);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initAuthImitation();
});
