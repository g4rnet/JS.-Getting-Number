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

  let withMultiply = getNumber(target, current * 3, "(" + expression + " * 3)");
  if (withMultiply !== null) {
    return withMultiply;
  }

  let withAddition = getNumber(target, current + 5, "(" + expression + " + 5)");
  if (withAddition !== null) {
    return withAddition;
  }

  return null;
}

let userInput = prompt("Введіть число, яке хочете отримати з числа 1:");
let number = Number(userInput);

if (isNaN(number) || !Number.isInteger(number)) {
  alert("Помилка: введіть ціле число.");
} else if (number < 1) {
  alert("Помилка: число має бути більше або рівне 1.");
} else {
  let result = getNumber(number);

  if (result === null) {
    console.log(
      "Число " + number + " неможливо отримати за допомогою * 3 та + 5",
    );
    alert("Число " + number + " неможливо отримати за допомогою * 3 та + 5");
  } else {
    console.log("Вираз для числа " + number + ": " + result);
    alert("Вираз для числа " + number + ": " + result);
  }
}
