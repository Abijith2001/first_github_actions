/* country = "India";
continent = "Asia";
population = 10000;

console.log(country);
console.warn(continent);
console.table(population);
console.error("this is error")
console.debug("this is debug");
console.info("this is info"); */

/* const language = "Hindi";
language = "English";
console.log(language);
 */

/* let india = 100;
let part_a, partb;
parta = partb = india / 4;
console.log("No. of people in each half would be " + parta);
parta++;
console.log(parta);
let finland = 6000000;
console.log(finland > india);
avgPopulation = 33000000;
console.log(india < avgPopulation);
let continent = "Asia";
let description =
  india +
  " is in " +
  continent +
  ", and its " +
  parta +
  " people speak " +
  "Hindi";
console.log(description);
 */

//Switch Statement

/* let day = "wednesday";

switch (day) {
  case "monday":
    console.log("Plan course structure");
    console.log("Go to coding meetup");
    break;
  case "tuesday":
    console.log("Prepare theory videos");
    break;
  case "wednesday":
  case "thursday":
    console.log("Write code examples");
    break;
  case "friday":
    console.log("Record videos");
    break;
  case "saturday":
  case "sunday":
    console.log("Enjoy the weekend :D");
    break;
  default:
    console.log("Not a valid day!");
}

if (day === "monday") {
  console.log("Plan course structure");
  console.log("Go to coding meetup");
} else if (day === "tuesday") {
  console.log("Prepare theory videos");
} else if (day === "wednesday" || day === "thursday") {
  console.log("Write code examples");
} else if (day === "friday") {
  console.log("Record videos");
} else if (day === "saturday" || day === "sunday") {
  console.log("Enjoy the weekend :D");
} else {
  console.log("Not a valid day!");
} */

//Understand the difference between == and ===

//Understand the difference between != and !==

//Understand truthy and falsy values
//5 falsy values: 0, '' or "", undefined, null NaN

//Understand the difference between Expressions and Statements
//Expression produces a value
//Statement performs an action
//Operators will always produce a value so they are expressions

//Ternary operator

/* age = 23;
let value = age >= 18 ? "I like to drink wine 🍷": "I like to drink water 💧";
console.log("Value is: " + value);
 */


//The history of JavaScript
//Transpiling and Polyfilling
//Babel is a tool that is used to convert modern JavaScript code into a backwards compatible version of JavaScript that can be run by older JavaScript engines. This process is known as transpiling.
//Polyfilling is the process of adding new functionality to older browsers that do not support certain features of modern JavaScript. This is typically done by including a JavaScript library that provides the missing functionality.


//Multi line strings

/* let multiline = `This is a multi
line string
line1
line2
line3`;
console.log(multiline); */


//Section 2:=======================>

/* "use strict";
//Strict mode helps us to write cleaner code and avoid some common mistakes
//It prevents us from doing certain things and throws more exceptions
//It helps in making the code more secure

let hasDriversLicense = false;
const passTest = true;

if (passTest) hasDriversLicense = true;
if (hasDriversLicense) console.log("I can drive :D");
 */


/* "use strict";

//Functions

function fruitProcessor(apples, oranges) {
    console.log(apples, oranges);
    const juice = `Juice with ${apples} apples and ${oranges} oranges.`;
    return juice;
}

let juice = fruitProcessor(5, 0);
console.log(juice);
console.log(fruitProcessor(2,3)); */

/* "use strict";

//Function Declarations vs. Expressions

//Function Declaration

function calcAge1(birthYear) {
    return 2025 - birthYear;
}

console.log(calcAge1(1990));

//Function Expression
const calcAge2 = function (birthYear) {
    return 2025 - birthYear;
}
console.log(calcAge2(2001));

//Arrow functions

const calcAge3 = birthYear => {
    console.log(2025 - birthYear);
    return 2025 - birthYear;
}
console.log(calcAge3(1975));


const age = 2025 - brithYear;
const calcAge4 = (brithYear, name) => {
    const retirementAge = 65 - age;
    console.log(`${name} retires in ${retirementAge} years`);
    return `${name} retires in ${retirementAge} years`;
}

console.log(calcAge4(1990, "Alice")); */


//arrays
/* 
"use strict";

const friends = ["Alice", "Bob", "Charlie"];
console.log(friends);
const years = new Array(1990, 1984, 2008, 2020);

friends[1] = "Eve";
console.log(friends.length);
console.log(friends.push("David"));
console.log(friends.unshift("John"));
console.log(friends);
console.log(friends.pop());
console.log(friends.shift());
console.log(friends.indexOf("Charlie"));
console.log(friends.includes("Bob"));
friends.push(23);
console.log(friends.includes("23"));
console.log(friends.includes(23));
console.log(friends);
 */



//objects

"use strict";

const alice = {
  firstName: "Alice",
  lastName: "Smith",
  age: 25,
  job: "Engineer",
  friends: ["Bob", "Charlie", "David"],
  hasDriversLicense: true
}

console.log(alice);
console.log(alice.lastName);
console.log(typeof alice);
console.log(`${alice.lastName} has ${alice.friends.length} friends out of which his best friend is ${alice.friends[alice.friends.length -1]}`);