"use strict";

const calculateTotal = (price, quantity) => {
  return price * quantity;
};
console.log(calculateTotal(50, 5));
const user = {
  name: "André",
  age: 25
};
const showUser = user => {
  const name = user.name,
    age = user.age;
  return "".concat(name, " tem ").concat(age, " anos");
};
console.log(showUser(user));