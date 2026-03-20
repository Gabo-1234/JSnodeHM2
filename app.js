const express = require("express");
const app = express();

let products = [
  { category: "electronics", productName: "Phone", price: 1200 },
  { category: "electronics", productName: "Laptop", price: 2500 },
  { category: "food", productName: "Apple", price: 2 },
  { category: "food", productName: "Bread", price: 1.5 },
];

app.get("/", (req, res) => {
  res.send("Welcome to the server");
});

app.get("/products", (req, res) => {
  let result = [...products];

  const { category, productName, sort } = req.query;

  if (category) {
    result = result.filter((p) => p.category === category);
  }

  if (productName) {
    result = result.filter((p) =>
      p.productName.includes(productName.toLowerCase()),
    );
  }

  if (sort) {
    if (sort === "price") {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === "category") {
      result.sort((a, b) => a.category.localeCompare(b.category));
    } else if (sort === "productName") {
      result.sort((a, b) => a.productName.localeCompare(b.productName));
    }
  }

  res.json(result);
});

app.get("/statistic/:category", (req, res) => {
  const category = req.params.category;

  const filtered = products.filter((p) => p.category === category);

  if (filtered.length === 0) {
    return res.status(404).json({ error: "Category not found" });
  }

  const total = filtered.reduce((sum, p) => sum + p.price, 0);
  const avg = total / filtered.length;

  res.json({
    category,
    count: filtered.length,
    averagePrice: avg,
  });
});

app.get("/add", (req, res) => {
  const { category, productName, price } = req.query;

  if (!category || !productName || !price) {
    return res.status(400).send("Missing parameters");
  }

  const newProduct = {
    category,
    productName,
    price: Number(price),
  };

  products.push(newProduct);

  res.send("Product added successfully");
});

app.get("/remove", (req, res) => {
  const { productName } = req.query;

  const index = products.findIndex((p) => p.productName === productName);

  if (index === -1) {
    return res.status(404).send("Product not found");
  }

  products.splice(index, 1);

  res.send("Product removed successfully");
});

app.get("/users/admin", (req, res) => {
  res.send("Admin page");
});

app.use((req, res) => {
  res.status(404).send("404 Page not found");
});

app.get("/home", (req, res) => {
    res.redirect("/")
})

app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});