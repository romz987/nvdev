import { logout } from "../authImitation.js"

const logoutButton = document.querySelector('#logout-button')

/* ==========================================================================
   Activate scripts
   ========================================================================== */

function initLogoutImitation() {
  if (logoutButton) {
    logoutButton.addEventListener('click', logout)
  }
}

document.addEventListener('DOMContentLoaded', () => {
  initLogoutImitation();
});
