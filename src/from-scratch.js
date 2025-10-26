// Create callback functions for Higher-Order Functions:
const logEachValue = (arr) => {
  for (let i = 0; i < arr.length; i++) {
    console.log(`Value: ${arr[i]}, index: ${i}.`)
  }
};

const makePeopleHappy = (arr) => {
  for (let i = 0; i < arr.length; i++) {
    arr[i].isHappy = true
  }
};

const getEvenNumbers = (arr) => {
  let evenArr = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
      evenArr.push(arr[i]);
    }
  };
  return evenArr;
};
const doubleEveryNumber = (arr) => {
  let doubleArr = [];
  for (let i = 0; i < arr.length; i++) {
    doubleArr.push(arr[i] * 2)
  };
  return doubleArr;
};

const convertToBooleans = (arr) => {
  let booleanArr = [];
  for (let i = 0; i < arr.length; i++) {
    !arr[i] ? booleanArr.push(false) : booleanArr.push(true)
  }
  return booleanArr;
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
