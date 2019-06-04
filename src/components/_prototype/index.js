function arrayValueWhereInt(propArray, propName, propResult, value) {
  return propArray[
    propArray.map(x => x[propName]).indexOf(parseInt(value, 10))
  ][propResult];
}

function getCookie(name) {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2)
    return parts
      .pop()
      .split(';')
      .shift();
  return '';
}

// eslint-disable-next-line import/prefer-default-export
export { arrayValueWhereInt, getCookie };
