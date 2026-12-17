"use strict";

var calculateTotal = function calculateTotal(price, quantity) {
  return price * quantity;
};
console.log(calculateTotal(50, 5));
var user = {
  name: "André",
  age: 25
};
var showUser = function showUser(user) {
  var name = user.name,
    age = user.age;
  return "".concat(name, " tem ").concat(age, " anos");
};
console.log(showUser(user));
