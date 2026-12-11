/**
 * The forms on this page are not connected to a backend yet. This keeps the browser's
 * built-in validation, then shows a polite confirmation instead of navigating away.
 * Replace with a real submit handler (or a plain `action` URL) when a form service is chosen.
 */
export function initDemoForms() {
  document.querySelectorAll<HTMLFormElement>('form[data-demo-form]').forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const status = form.querySelector<HTMLElement>('[data-form-status]');
      if (status) {
        status.classList.remove('sr-only');
        status.textContent = 'Thanks! This form is not connected yet, so nothing was sent. Please call 555-010-0123.';
      }
    });
  });
}
