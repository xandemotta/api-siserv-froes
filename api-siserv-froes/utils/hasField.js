function hasField(array, field) {
  for (const obj of array) {
    if(obj.hasOwnProperty(field)) {
      return true;
    }
  }
  return false;
}

function getField(array, field) {
  for (const obj of array) {
    if(obj.hasOwnProperty(field)) {
      return obj[field];
      
    }
  }
  return null;
}

export { hasField, getField };