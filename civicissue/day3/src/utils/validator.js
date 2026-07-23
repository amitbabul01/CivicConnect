const validator = require('validator');

const validate = (data) => {
  const mandatoryFields = ['firstName', 'lastName', 'emailId', 'password'];
  const hasAllFields = mandatoryFields.every((k) => Object.keys(data).includes(k));

  if (!hasAllFields) {
    throw new Error("Some required fields are missing");
  }

  if (!validator.isEmail(data.emailId)) {
    throw new Error("Invalid email address");
  }

  if (!validator.isStrongPassword(data.password)) {
    throw new Error("Weak password — use at least 8 chars, uppercase, lowercase, number & symbol");
  }

  return true;
};

module.exports = validate;
