export const ValidateNumber = value => {
  // return !RegExp('^[1-9][0-9]*[.]?[0-9]*$').test(value);
  return !RegExp('^([1-9]+\\,?[0-9]*)$').test(value);
};

export const ValidateNumberAllowZero = value => {
  return !RegExp('^[0-9]+[.]?[0-9]*$').test(value);
};

export const ValidatePhone = value => {
  return !RegExp('^\\+?\\d+$').test(value);
};

export const ValidateString = value => {
  return !RegExp('.+').test(value);
};
