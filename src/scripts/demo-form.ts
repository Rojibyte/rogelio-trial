import { site } from '../data/site';

/**
 * The forms on this page are not connected to a backend yet. On submit this validates the
 * required fields with inline messages (a quick shake on the bad ones), then fades the form out
 * and replaces it with a thank-you that tells people to call. Replace the success branch with a
 * real submit handler (or a plain `action` URL) when a form service is chosen.
 */
const reduce = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

type Control = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

const messages: Record<string, string> = {
  name: 'Please enter your name',
  phone: 'Please enter your phone number',
  address: 'Please enter your address or ZIP',
  service: 'Please choose a service',
};

function clearError(control: Control) {
  control.removeAttribute('aria-invalid');
  control.removeAttribute('aria-describedby');
  control.closest('.field, .hero-field')?.querySelector('.field-error')?.remove();
}

function showError(control: Control) {
  const host = control.closest('.field, .hero-field');
  if (!host) return;
  clearError(control);
  const error = document.createElement('p');
  error.className = 'field-error';
  error.id = `${control.id || control.name}-error-${Math.random().toString(36).slice(2, 7)}`;
  error.textContent = messages[control.name] ?? 'Please fill in this field';
  host.append(error);
  control.setAttribute('aria-invalid', 'true');
  control.setAttribute('aria-describedby', error.id);
  // Restart the shake if it is already running.
  control.classList.remove('is-shaking');
  void control.offsetWidth;
  control.classList.add('is-shaking');
}

function showSuccess(form: HTMLFormElement) {
  const swap = () => {
    const done = document.createElement('div');
    done.className = 'form-done';
    done.tabIndex = -1;
    done.setAttribute('role', 'status');
    done.setAttribute('aria-live', 'polite');
    done.innerHTML = `
      <h3 class="form-done__title">Thanks!</h3>
      <p>This form isn't connected yet, so nothing was sent.</p>
      <p>Please call <a href="${site.phone.href}">${site.phone.display}</a></p>`;
    form.classList.remove('is-leaving');
    form.replaceChildren(done);
    done.focus({ preventScroll: true });
  };
  // Keep the form's height so the layout doesn't jump while the content swaps.
  form.style.minHeight = `${form.offsetHeight}px`;
  if (reduce()) return swap();
  form.classList.add('is-leaving');
  window.setTimeout(swap, 300);
}

export function initDemoForms() {
  document.querySelectorAll<HTMLFormElement>('form[data-demo-form]').forEach((form) => {
    // Inline messages replace the browser's own bubbles (kept when JS is off).
    form.noValidate = true;
    const controls = () => Array.from(form.querySelectorAll<Control>('input, select, textarea'));

    controls().forEach((control) => {
      control.addEventListener('input', () => control.getAttribute('aria-invalid') && clearError(control));
      control.addEventListener('animationend', () => control.classList.remove('is-shaking'));
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const invalid = controls().filter((c) => !c.checkValidity());
      controls().filter((c) => c.checkValidity()).forEach(clearError);
      if (invalid.length) {
        invalid.forEach(showError);
        invalid[0].focus();
        return;
      }
      showSuccess(form);
    });
  });
}
