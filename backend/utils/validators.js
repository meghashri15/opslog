const EMAIL_REGEX = /^\S+@\S+\.\S+$/;
const { SERVICES, SEVERITIES, STATUSES } = require("./constants");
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
const validateCreateIncident = ({
  title,
  description,
  service,
  severity,
} = {}) => {
  if (
    typeof title !== "string" ||
    title.trim().length < 3 ||
    title.trim().length > 100
  ) {
    return "Title must be between 3 and 100 characters";
  }
  if (
    description !== undefined &&
    (typeof description !== "string" || description.length > 2000)
  ) {
    return "Description must be text up to 2000 characters";
  }
  if (!SERVICES.includes(service)) {
    return `Service must be one of: ${SERVICES.join(", ")}`;
  }
  if (!SEVERITIES.includes(severity)) {
    return `Severity must be one of: ${SEVERITIES.join(", ")}`;
  }
  return null;
};
// Every field is optional here, but any field that IS sent must be valid.
const validateUpdateIncident = ({
  title,
  description,
  service,
  severity,
  status,
  resolutionNote,
} = {}) => {
  if (
    title !== undefined &&
    (typeof title !== "string" ||
      title.trim().length < 3 ||
      title.trim().length > 100)
  ) {
    return "Title must be between 3 and 100 characters";
  }
  if (
    description !== undefined &&
    (typeof description !== "string" || description.length > 2000)
  ) {
    return "Description must be text up to 2000 characters";
  }
  if (service !== undefined && !SERVICES.includes(service)) {
    return `Service must be one of: ${SERVICES.join(", ")}`;
  }
  if (severity !== undefined && !SEVERITIES.includes(severity)) {
    return `Severity must be one of: ${SEVERITIES.join(", ")}`;
  }
  if (status !== undefined && !STATUSES.includes(status)) {
    return `Status must be one of: ${STATUSES.join(", ")}`;
  }
  if (resolutionNote !== undefined && typeof resolutionNote !== "string") {
    return "Resolution note must be text";
  }
  return null;
};
module.exports = {
  validateRegisterInput,
  validateLoginInput,
  validateCreateIncident,
  validateUpdateIncident,
};
