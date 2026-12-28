// Desafio 1.1 — Contagem de produtos
// Dificuldade: básica | Cenário profissional: e-commerceImagine que você está desenvolvendo um sistema de gerenciamento de produtos para uma loja virtual.

// O sistema precisa informar quantos produtos estão cadastrados.

const products = [
    "Keyboard",
    "Mouse",
    "Monitor",
    "Headset",
    "Notebook",
    "Webcam"
]

const countProducts = products => products.length
console.log(countProducts(products))