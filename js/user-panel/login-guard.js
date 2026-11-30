import { isAuthenticated } from "../authImitation.js";

function redirectIfAuthenticated() {
  if (isAuthenticated()) {
    location.replace('index.html')
  }
}

/* ==========================================================================
   Activate scripts
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  redirectIfAuthenticated();
});

