import { isAuthenticated } from './authImitation.js';

const userPane = document.querySelector('#user-pane');

/* ==========================================================================
   Create login or user pane
   ========================================================================== */

function createLoginPane() {
  const a = document.createElement('a');
  a.className = 'text-2xl';
  a.href = 'panel.html';
  a.textContent = 'Login';
  return a
}

function createUserPane() {
  const a = document.createElement('a');
  a.className = 'text-2xl';
  a.href = 'panel.html';
  a.textContent = 'User panel';
  return a
}

/* ==========================================================================
   Render pane
   ========================================================================== */

function renderUserPane() {
  if (userPane && isAuthenticated()) {
    console.log('you are in');
    userPane.append(createUserPane())
  } else {
    userPane.append(createLoginPane())
  }
}

/* ==========================================================================
   Activate scripts
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  renderUserPane();
});
