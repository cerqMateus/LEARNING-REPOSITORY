import { createProduct, Product } from "./product.js";

const product = createProduct(1, "Smartphone", 1000);
const product2 = new Product(2, "Tablet", 2000);

console.log(product.getInfo());
console.log(product2.getInfo());
