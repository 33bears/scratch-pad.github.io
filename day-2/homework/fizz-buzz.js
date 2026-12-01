// #!/usr/bin/env node

'use strict';

/**
 * 2: Fizz Buzz
 *
 *  a. Write a Function called fizzBuzz that prints the numbers from 1 to 100.
 *  b. BUT, for multiples of three print “Fizz” instead of the number.
 *  c. AND for the multiples of five print “Buzz”.
 *  d. FINALLY, for numbers which are multiples of both three and five print “FizzBuzz”.
 */
function fizzBuzz() {
  // YOUR CODE HERE //
  for(let num = 1; num <= 100; num++){
    if(num % 3 === 0){
      return "Fizz";
    }else if(num % 5 === 0){
      return "Buzz";
    }else{
      return num;
    }
    if(num % 3 === 0 && num % 5 === 0){
      return "FizzBuzz";
    }
  }
}

// DON'T REMOVE THIS CODE //////////////////////////////////////////////////////
if (
  typeof process !== 'undefined' &&
  typeof process.versions.node !== 'undefined'
) {
  // here, export any references you need for tests //
  module.exports.fizzBuzz = fizzBuzz;
}
