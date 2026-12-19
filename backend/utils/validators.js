const EMAIL_REGEX = /^\S+@\S+\.\S+$/;

// Each function returns an error message, or null if the input is fine.

const validateRegisterInput = ({ name, email, password } = {}) => {
  if (typeof name !== "string" || name.trim().length < 2) {
    return "Name must be at least 2 characters";
  }
  if (name.trim().length > 50) {
    return "Name must be at most 50 characters";
  }
  if (typeof email !== "string" || !EMAIL_REGEX.test(email.trim())) {
    return "Please provide a valid email address";
  }
  if (typeof password !== "string" || password.length < 8) {
    return "Password must be at least 8 characters";
  }
  if (password.length > 72) {
    return "Password must be at most 72 characters";
  }
  return null;
};

const validateLoginInput = ({ email, password } = {}) => {
  if (typeof email !== "string" || !EMAIL_REGEX.test(email.trim())) {
    return "Please provide a valid email address";
  }
  if (typeof password !== "string" || password.length === 0) {
    return "Password is required";
  }
  return null;
};

module.exports = { validateRegisterInput, validateLoginInput };
