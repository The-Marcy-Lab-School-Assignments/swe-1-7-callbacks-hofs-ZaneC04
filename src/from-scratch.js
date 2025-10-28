// Create callback functions for Higher-Order Functions:
const logEachValue = (arr) => {
  arr.forEach((val, i) => console.log(`Value: ${val}, index: ${i}.`))
};

const makePeopleHappy = (arr) => {
  arr.forEach((val) => val.isHappy = true)
};

const getEvenNumbers = (arr) => {
  return arr.filter(val => val % 2 === 0)
};

const doubleEveryNumber = (arr) => {
  return arr.map(val => val * 2)
};

const convertToBooleans = (arr) => {
  return arr.map(val => Boolean(val))
};

// Create your own Higher Order Functions:
const myForEach = (array, callback) => {
  for (let i = 0; i < array.length; i++) {
    callback(array[i]);
  }
};

const myMap = (array, transform) => {
  let transArr = [];
  for (let i = 0; i < array.length; i++) {
    transArr.push(transform(array[i]));
  };
  return transArr;
};

const myFilter = (array, test) => {
  let filterArr = [];
  for (let i = 0; i < array.length; i++) {
    if (test(array[i])) {
      filterArr.push(array[i])
    }
  }
  return filterArr;
};

const myFind = (array, test) => {
  for (let i = 0; i < array.length; i++) {
    if (test(array[i])) {
      return array[i]
    }
  }
};

// Use Array.sort() and provide the correct callback sorting function:
module.exports = {
  logEachValue,
  makePeopleHappy,
  getEvenNumbers,
  doubleEveryNumber,
  convertToBooleans,
  myForEach,
  myMap,
  myFind,
  myFilter,
};
