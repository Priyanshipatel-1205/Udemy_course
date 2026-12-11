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

//HOISTING

//console.log(me); // undefined due to hoisting
// console.log(job); // ReferenceError: Cannot access 'job' before initialization
// console.log(year); // ReferenceError: Cannot access 'year' before initialization

/*
var me = 'Jonas';
let job = 'teacher';
const year = 1991;

// Functions

console.log(addDec(2,3)); //no error
//console.log(addExpr(2,3)); //ReferenceError: Cannot access 'addExpr' before initialization
console.log(addArrow);
//console.log(addArrow(2,3));

function addDec(a,b){
  return a+b;
}

const addExpr = function (a,b){
  return a+b;
}

var addArrow = (a,b) => a+b;

// Example
if(!numproducts) deleteShoppingCart();
var numproducts = 10;

function deleteShoppingCart(){
  console.log('All products deleted');
}

var x = 2;
let y = 1;
const z = 3;

console.log(x === window.x);
console.log(y === window.y);
console.log(z === window.z);
*/

/*
console.log(this);

const calcAge = function (birthYear){
  console.log(2037 - birthYear);  //46
  console.log(this); // undefined
}

calcAge(1991);

const calcAgeArrow = birthYear => {
  console.log(2037 - birthYear);  //57
  console.log(this); // window, lexical this keyword (uses parents scope)
  //Arrow functions dont get their own this keyword
}

calcAgeArrow(1980);

const jonas = {
  year: 1991,
  calcAge: function(){
    console.log(this);
    console.log(2037 - this.year);
  },
}

jonas.calcAge();

const matilda = {
  year: 2017,
};

matilda.calcAge = jonas.calcAge;
matilda.calcAge();

const f = jonas.calcAge;
f();
*/

/*
const jonas = {
  firstName: 'Jonas',
  year: 1991,
  calcAge: function(){
    //console.log(this);
    console.log(2037 - this.year);

    // Solution 1
    // const self = this;
    // const isMillenial = function(){
    //   console.log(self);
    //   console.log(self.year >= 1981 && self.year<=1996);
    //   //console.log(this.year >= 1981 && this.year<=1996);
    // };

    // Solution 2
    const isMillenial = () => {
      console.log(this);
      console.log(this.year >= 1981 && this.year<=1996);
    };
    
    isMillenial();
  },

  greet: () => {
    console.log(this);
    console.log(`Hey ${this.firstName}`);
  }
};

jonas.greet(); //arrow functions dont have their own this keyword so undefined
//Hey undefined
//so, dont use arrow functions as method
jonas.calcAge();

//Arguments keyword
const addExpr = function (a, b){
  console.log(arguments);
  return a+b;
};
addExpr(2, 5);
addExpr(2, 5, 8 , 10);

var addArrow = (a,b) => {
  console.log(arguments);
  return a+b;
};
addArrow(2, 5, 8);
*/

//Object References (Shallow vs Deep Copies)

const jessica1 = {
  firstName: 'Jessica',
  lastName: 'Williams',
  age: 27,
};

function marryPerson(originalPerson, newLastName){
  originalPerson.lastName = newLastName;
  return originalPerson;
}

const marriedJessica = marryPerson(jessica1, 'Davis');

//const marriedJessica = jessica;
//marriedJessica.lastName = 'Davis';

console.log('Before:', jessica1); //{firstName: 'Jessica', lastName: 'Davis', age: 27}
console.log('After: ', marriedJessica); //{firstName: 'Jessica', lastName: 'Davis', age: 27}
// same because both are pointing to the same reference of the object

const jessica = {
  firstName: 'Jessica',
  lastName: 'Williams',
  age: 27,
  family: ['Alice', 'Bob'],
};

// Shallow Copy
const jessicaCopy = {...jessica}; 
jessicaCopy.lastName = 'Davis';

//console.log(jessica, jessicaCopy);

// jessicaCopy.family.push('Mark');
// jessicaCopy.family.push('Max');

// console.log('Before:', jessica); 
// console.log('After: ', jessicaCopy);

//Deep Copy/clone
const jessicaClone = structuredClone(jessica);
jessicaClone.family.push('Mark');
jessicaClone.family.push('Max');

console.log('Original:', jessica); 
console.log('Clone: ', jessicaClone);