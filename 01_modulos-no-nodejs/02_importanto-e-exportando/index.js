console.log("Importando e exportando arquivos");
const { createProduct, Product } = require("./products");

require("./hello");

const product = createProduct(1, "Smartphone", 1000);
const product2 = new Product(2, "Tablet", 2000);

console.log(product.getInfo());
console.log(product2.getInfo());
