// #!/usr/bin/env node

'use strict';

/**
 * IN CLASS EXERCISE: stringy.js
 */

/**
 * Given an input String, return its length.
 *
 * TIP: In JavaScript, how can we decipher the length of a String?
 * work?
 */

/*
I: a string
O: the length of the string input
C: n/a
E:n/a
*/

function length(string) {
  // YOUR CODE HERE //
  return string.length;
}

/**
 * Given an input String, return a new String forced to lowercase.
 */

/*
I: a string
O: the input string in lowercase 
C: n/a
E: n/a
*/

function toLowerCase(string) {
  // YOUR CODE HERE //
  return string.toLowerCase();
}

/**
 * Given an input String, return a new String forced to uppercase.
 */

/*
I: a string
O: the input string in upper case
C: n/a
E: n/a
*/

function toUpperCase(string) {
  // YOUR CODE HERE //
  return string.toUpperCase();
}

/**
 * Given an input String, return a new String forced to dash-case.
 *
 * Examples:
 *
 *      toDashCase('Hello World'); // => 'hello-world'
 *
 * TIP: Solve this problem using a combination of split and join.
 *
 */

/*
I: a string with multiple words
O: the input string putting a '-' between the words
C: n/a
E: n/a
*/

function toDashCase(string) {
  // YOUR CODE HERE //
  let splitString = string.split(' ');
  let joinString = splitString.join('-')
  let lowerCaseString = joinString.toLowerCase();
  return lowerCaseString;
}

/**
 * Given an input String and a single character, return true if the String
 * begins with the character, false otherwise. The Function is case insensitive.
 *
 * Example:
 *
 *      beginsWith('Max', 'm'); // => true;
 *      beginsWith('Max', 'z'); // => false;
 *
 * TIP: How can you use Array access to your advantage here? How can you
 *      ensure uppercase and lowercase can be compared equally?
 *
 */

/*
I: a string and a character
O: boolean of if the character provided = the string's first character
C:
E:
*/

function beginsWith(string, char) {
  // YOUR CODE HERE //
  if(string.charAt(0).toLowerCase() === char.toLowerCase()){
    return true;
  }else{
    return false;
  }
}

/**
 * Given an input String and a single character, return true if the String
 * ends with the character, false otherwise. The Function is case insensitive.
 *
 * Example:
 *
 *      endsWith('Max', 'X'); // => true;
 *      endsWith('Max', 'z'); // => false;
 *
 * TIP: How can you use Array access to your advantage here? How can you
 *      ensure uppercase and lowercase can be compared equally?
 */

/*
I: a string and a character
O: boolean for if the charcter = the ending character of the string
C:
E:
*/


function endsWith(string, char) {
  // YOUR CODE HERE //
  if(string.charAt(string.length - 1).toLowerCase() === char.toLowerCase()){
    return true;
  }else{
    return false;
  }
}


/**
 * Given two input Strings, return the Strings concatenated into one.
 *
 * TIP: What's the operator to concatenate two Strings?
 */

/*
I: 2 strings
O: the 2 strings concat together
C:
E:
*/

function concat(stringOne, stringTwo) {
  // YOUR CODE HERE //

  return stringOne.concat(stringTwo);
}

/**
 * Given any number of Strings, return all of them joined together.
 *
 * Example:
 *
 *      join("my", "name", "is", "Ben"); // => "mynameisBen";
 *
 * TIP: This Function pulls out all the arguments passed to it and stores them
 *      in an Array called args.
 */

/*
I: any number of strings
O: all strings joined together
C:
E:
*/

function join(stringOne, stringTwo) {
  // YOUR CODE HERE //
  var args = Array.from(arguments);

  return args.join("");
}

/**
 * Given two Strings, return the longest of the two.
 *
 * Example:
 *
 *      longest("ben", "maggie");   //-> "maggie"
 *
 * TIP: What property of the String do we need to compare?
 */

/*
I: 2 strings
O: whichever string is longest
C:
E:
*/

function longest(stringOne, stringTwo) {
  // YOUR CODE HERE //
  let firstLength = stringOne.length;
  let secondLength = stringTwo.length;
  
  if(firstLength > secondLength){
    return stringOne;
  }else{
    return stringTwo;
  }
}

/**
 * Given two Strings, return 1 if the first string is higher in alphabetical order (meaning earlier in the alphabet) than
 * the second, return -1 if the second is higher in alphabetical order than the
 * first, and return 0 if they're equal.
 *
 * TIP: How can we compare Strings? Is 'a' greater than or less than 'b'?
 */

/*
I: 2 strings
O: return '1' if string 1 is earlier in the alphabet, '-1' if string 2 is earlier, or '0' if theyre equal
C:
E:
*/

function sortAscending(stringOne, stringTwo) {
  // YOUR CODE HERE //
  return stringTwo.localeCompare(stringOne);
}

/**
 * Given two Strings, return 1 if the first is lower in alphabetical order (meaning later in the alphabet) than
 * the second, return -1 if the second is lower in alphabetical order than the
 * first, and return 0 if they're equal.
 *
 * TIP: How can we compare Strings? Is 'a' greater than or less than 'b'?
 */

/*
I: 2 strings
O: reverse of above code, but same idea
C:
E:
*/

function sortDescending(stringOne, stringTwo) {
  // YOUR CODE HERE //
  return stringOne.localeCompare(stringTwo);
}

// DON'T REMOVE THIS CODE //////////////////////////////////////////////////////
if (
  typeof process !== 'undefined' &&
  typeof process.versions.node !== 'undefined'
) {
  // here, export any references you need for tests //
  module.exports.length = length;
  module.exports.toLowerCase = toLowerCase;
  module.exports.toUpperCase = toUpperCase;
  module.exports.toDashCase = toDashCase;
  module.exports.beginsWith = beginsWith;
  module.exports.endsWith = endsWith;
  module.exports.concat = concat;
  module.exports.join = join;
  module.exports.longest = longest;
  module.exports.sortAscending = sortAscending;
  module.exports.sortDescending = sortDescending;
}
