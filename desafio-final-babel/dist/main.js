"use strict";

var products = [{
  name: "Teclado",
  price: 150,
  quantity: 2
}, {
  name: "Mouse",
  price: 80,
  quantity: 1
}, {
  name: "Monitor",
  price: 900,
  quantity: 1
}];
var calcularTotalPedido = function calcularTotalPedido(itens) {
  var total = itens.reduce(function (acumulador, _ref) {
    var price = _ref.price,
      quantity = _ref.quantity;
    return acumulador + price * quantity;
  }, 0);
  return total;
};
var calcTotal = document.getElementById("total");
calcTotal.textContent = calcularTotalPedido(products).toLocaleString("pt-BR", {
  style: "currency",
  currency: "BRL"
});