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
  // console.log(formData.get('login'));
  // console.log(formData.get('password'));
  // console.log(authData.isValid(formData));
}

function logout() {}

function isAuthenticated() {}

function initAuthImitation() {
  if (loginForm) {
    loginForm.addEventListener('submit', login);
  }
}

/* ==========================================================================
   Activate scripts
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initAuthImitation();
});
