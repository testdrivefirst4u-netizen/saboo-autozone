export const PHONE_REGEX = /^[6-9]\d{9}$/;
export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateRequired(value, message = 'This field is required') {
  return value && String(value).trim() ? '' : message;
}

export function validatePhone(value, required = true) {
  if (!value) return required ? 'Phone number is required' : '';
  return PHONE_REGEX.test(value) ? '' : 'Enter a valid 10-digit mobile number';
}

export function validateEmail(value, required = false) {
  if (!value) return required ? 'Email is required' : '';
  return EMAIL_REGEX.test(value) ? '' : 'Enter a valid email address';
}
