"use strict";
let result = document.querySelector("#result");
const sum = () => {
  let firstNum = document.querySelector("#input1");
  let secNum = document.querySelector("#input2");
  result.textContent = Number(firstNum.value) + Number(secNum.value);
};
const difference = () => {
  let firstNum = document.querySelector("#input1");
  let secNum = document.querySelector("#input2");
  result.textContent = Number(firstNum.value) - Number(secNum.value);
};
const product = () => {
  let firstNum = document.querySelector("#input1");
  let secNum = document.querySelector("#input2");
  result.textContent = Number(firstNum.value) * Number(secNum.value);
};
const quotient = () => {
  let firstNum = document.querySelector("#input1");
  let secNum = document.querySelector("#input2");
  result.textContent = Number(firstNum.value) / Number(secNum.value);
};
const power = () => {
  let firstNum = document.querySelector("#input1");
  let secNum = document.querySelector("#input2");
  result.textContent = Math.pow(Number(firstNum.value), Number(secNum.value));
};
const sqrt = () => {
  let firstNum = document.querySelector("#input1");
  let secNum = document.querySelector("#input2");
  result.textContent = Math.pow(Number(firstNum.value), 1 / Number(secNum.value));
};
const factorial = () => {
  let firstNum = document.querySelector("#input1");
  let temp = 1;
  for (let i = Number(firstNum.value); i > 0; i--) {
    temp *= i;
  }
  result.textContent = temp;
};
