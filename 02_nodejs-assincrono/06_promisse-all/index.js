const loadProduct = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      reject([{ id: "1", name: "Macbook", price: 900 }]);
    }, 3000);
  });
};

const loadCategories = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([{ id: "1", name: "Notebook" }]);
    }, 3000);
  });
};

const loadUsers = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve([{ id: "1", name: "Mateus Cerqueira", age: 23 }]);
    }, 3000);
  });
};
try {
  const results = await Promise.allSettled([
    loadProduct(),
    loadCategories(),
    loadUsers(),
  ]);
  console.log(results);
} catch (error) {
  console.error("Error loading data:", error);
}
