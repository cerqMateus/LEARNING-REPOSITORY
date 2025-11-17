class Product {
  constructor(id, name, price) {
    this.id = id;
    this.name = name;
    this.price = price;
  }

  getInfo() {
    return `ID: ${this.id} - Nome do produto: ${this.name} - Preço: $${this.price}`;
  }
}

function createProduct(id, name, price) {
  return new Product(id, name, price);
}

module.exports = {
  createProduct,
  Product,
};
