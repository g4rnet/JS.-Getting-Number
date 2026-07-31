"use strict";

/**
 * @param {number} target
 * @param {number} current
 * @param {string} expression
 * @returns {string|null}
 */
function getNumber(target, current = 1, expression = "1") {
  if (current === target) {
    return expression;
  }

  if (current > target) {
    return null;
  }

  const multiplyResult = getNumber(target, current * 3, `(${expression} * 3)`);
  if (multiplyResult !== null) {
    return multiplyResult;
  }

  return getNumber(target, current + 5, `(${expression} + 5)`);
}

/**
 * @param {number} number
 */
function printResult(number) {
  if (!Number.isInteger(number) || number < 1) {
    console.log(`Error: "${number}" is not an integer >= 1.`);
    return;
  }

  const result = getNumber(number);

  if (result === null) {
    console.log(`Cannot get ${number} using * 3 and + 5.`);
  } else {
    console.log(`Solution for ${number}: ${result}`);
  }
}

module.exports = { getNumber };

printResult(13);

printResult(7);

printResult(-5);
