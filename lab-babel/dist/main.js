"use strict";

//SOMA
var sum = function sum(a, b) {
  return a + b;
};
console.log(sum(10, 20));

//MULTIPLICAÇÃO
var multiply = function multiply(a, b) {
  return a * b;
};
console.log(multiply(5, 10));

//SUBTRAÇÃO
var subtract = function subtract(a, b) {
  return a - b;
};
console.log(subtract(20, 5));

//DIVISÃO
var divide = function divide(a, b) {
  return a / b;
};
console.log(divide(100, 2));

//ELEVADO AO QUADRADO
var square = function square(number) {
  return Math.pow(number, 2);
};
console.log("Elevado ao ²", square(5));
