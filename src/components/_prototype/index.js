function arrayValueWhereInt(propArray, propName, propResult, value) {
  return propArray[propArray.map(x => x[propName]).indexOf(value)][propResult];
}

function filterOutDifferenceTwoArray(firstArray, secondArray) {
  return firstArray.filter(item => secondArray.indexOf(item) < 0);
}

function filterOutDifferenceTwoArrayBasedOn(firstArray, secondArray, keyName) {
  return firstArray.filter(
    item => secondArray.map(child => child[keyName]).indexOf(item[keyName]) < 0
  );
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
export {
  arrayValueWhereInt,
  filterOutDifferenceTwoArray,
  filterOutDifferenceTwoArrayBasedOn,
  getCookie
};
