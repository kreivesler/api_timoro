const NAME_REGEX = /^\w+(\s\w+)*$/;
const EMAIL_REGEX = /^\S+@\S+\.\S+$/;
const DOCUMENT_REGEX = /^(\d{11})|(\d{14})$/;
const PHONE_REGEX = /^(\(\d{2}\)\s?\d{5}\-?\d{4})|(\d{11})$/;
const PASSWORD_REGEX =
  /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[@$!%&?])[A-Za-z\d@$!%*?&]{8,}$/;


module.exports = { name: NAME_REGEX, email: EMAIL_REGEX, cpf: DOCUMENT_REGEX, phone: PHONE_REGEX, password: PASSWORD_REGEX }