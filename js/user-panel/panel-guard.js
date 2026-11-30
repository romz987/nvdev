import { isAuthenticated } from "../authImitation.js";

function redirectIfAuthenticated() {
  if (!isAuthenticated()) {
    location.replace('login.html')
  }
}

/* ==========================================================================
   Activate scripts
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  redirectIfAuthenticated();
});


