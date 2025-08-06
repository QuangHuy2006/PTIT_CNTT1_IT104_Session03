"use strict";
let firstString = "banana";
let secString = "hello world";
let array = [];
for (let i = 0; i < secString.length; i++) {
    if (array.length == 0) {
        array.push(secString[i]);
    }
    for (let j = 0; j < array.length; j++) {
        if (array.some((value) => secString[i] == value)) {
        }
        else
            array.push(secString[i]);
    }
}
let temp = "";
for (let j = 0; j < array.length; j++) {
    temp += array[j];
}
console.log(temp);
