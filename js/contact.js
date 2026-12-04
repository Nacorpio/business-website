/* Contact form: validation and a confirmation message.
   This is a demo site with no server, so nothing is sent or stored. */
(function () {
  const form = document.querySelector('#contactForm');
  const status = document.querySelector('#formStatus');
  const submit = form.querySelector('[type="submit"]');
  const fields = Array.from(form.querySelectorAll('input, textarea'));
  let submitted = false;

  // Returns the error message for a field, or an empty string when it is valid.
  function getError(field) {
    const value = field.value.trim();

    if (field.name === 'name') {
      return value.length < 2 ? 'Enter your name (at least 2 characters).' : '';
    }
    if (field.name === 'email') {
      // Something before @, and a dot somewhere after it.
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? '' : 'Enter an email address like name@example.com.';
    }
    return value.length < 10 ? 'Write a message of at least 10 characters.' : '';
  }

  // Marks the field as valid or invalid and returns true when it is valid.
  function validate(field) {
    const error = getError(field);
    field.classList.toggle('is-invalid', error !== '');
    field.setAttribute('aria-invalid', String(error !== ''));
    document.querySelector('#' + field.id + 'Error').textContent = error;
    return error === '';
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    submitted = true;

    const invalid = fields.filter(function (field) { return !validate(field); });
    if (invalid.length > 0) {
      status.textContent = '';
      invalid[0].focus();
      return;
    }

    const name = form.elements.namedItem('name').value.trim();
    form.reset();
    submitted = false;
    // textContent, not innerHTML, so typed text can never run as HTML.
    status.textContent = 'Thanks, ' + name + '. This is a demo site, so nothing was sent.';
  });

  // After the first attempt, errors update while the visitor types.
  fields.forEach(function (field) {
    field.addEventListener('input', function () {
      if (submitted) validate(field);
    });
  });

  // "Choose Pro" and friends preselect that plan in the form.
  document.querySelectorAll('[data-plan]').forEach(function (button) {
    button.addEventListener('click', function () {
      form.elements.namedItem('plan').value = button.dataset.plan;
    });
  });

  // The button starts disabled, so the form cannot be submitted without this script.
  submit.disabled = false;
})();
