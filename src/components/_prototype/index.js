function arrayValueWhereInt(propArray, propName, propResult, value) {
  return propArray[
    propArray.map(x => x[propName]).indexOf(parseInt(value, 10))
  ][propResult];
}

// eslint-disable-next-line import/prefer-default-export
export { arrayValueWhereInt };
