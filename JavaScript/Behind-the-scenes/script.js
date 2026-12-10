'use strict';

/*
function calcAge(birthYear) {
  const age = 2037 - birthYear;

  function printAge() {
    let output = `${firstName}, you are ${age}, born in ${birthYear}`;
    console.log(output);

    if(birthYear >= 1981 && birthYear <= 1996) {
      var millenial = true;
      const firstName = 'Steven'; // this firstName is block scoped and will not affect the outer firstName
      output = 'NEW OUTPUT!'; // this will change the output variable in the parent scope
    
      const str = `Oh, and you're a millenial, ${firstName}`;
      console.log(str);

      function add(a, b) {
        return a + b;
      }
      }
    //console.log(str); // ReferenceError: str is not defined
    console.log(millenial); // true because var is function scoped, not block scoped
    // console.log(add(2, 3)); // ReferenceError: add is not defined because functions are block scoped in strict mode
    console.log(output); // NEW OUTPUT! because the output variable was changed in the if block
  }

  printAge();

  return age;
}

const firstName = 'Jonas';
calcAge(1991);
// console.log(age); // ReferenceError: age is not defined
// printAge(); // ReferenceError: printAge is not defined
*/

console.log(me); // undefined due to hoisting
// console.log(job); // ReferenceError: Cannot access 'job' before initialization
// console.log(year); // ReferenceError: Cannot access 'year' before initialization

var me = 'Jonas';
let job = 'teacher';
const year = 1991;