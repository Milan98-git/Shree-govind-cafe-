const form = document.getElementById('feedbackForm');
const successMessage = document.getElementById('successMessage');
const messageField = document.getElementById('message');
const charCounter = document.getElementById('charCounter');

const errorFields = {
  name: document.getElementById('nameError'),
  email: document.getElementById('emailError'),
  rating: document.getElementById('ratingError'),
  category: document.getElementById('categoryError'),
  message: document.getElementById('messageError')
};

const clearErrors = () => {
  Object.values(errorFields).forEach((field) => {
    field.textContent = '';
  });
};

const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

const validate = () => {
  clearErrors();
  let valid = true;

  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const rating = form.rating.value;
  const category = form.category.value;
  const message = form.message.value.trim();

  if (name.length < 2) {
    errorFields.name.textContent = 'Please enter at least 2 characters.';
    valid = false;
  }

  if (!isValidEmail(email)) {
    errorFields.email.textContent = 'Please enter a valid email address.';
    valid = false;
  }

  if (!rating) {
    errorFields.rating.textContent = 'Please select a rating.';
    valid = false;
  }

  if (!category) {
    errorFields.category.textContent = 'Please choose a feedback type.';
    valid = false;
  }

  if (message.length < 10) {
    errorFields.message.textContent = 'Feedback must be at least 10 characters.';
    valid = false;
  }

  if (message.length > 500) {
    errorFields.message.textContent = 'Feedback must be 500 characters or fewer.';
    valid = false;
  }

  return valid;
};

messageField.addEventListener('input', () => {
  charCounter.textContent = `${messageField.value.length}/500`;
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  successMessage.textContent = '';

  if (!validate()) {
    return;
  }

  successMessage.textContent = 'Thank you! Your feedback has been submitted.';
  form.reset();
  charCounter.textContent = '0/500';
});
