const express = require("express");
const app = express();

let products = [
  { category: "electronics", productName: "Phone", price: 1200 },
  { category: "electronics", productName: "Laptop", price: 2500 },
  { category: "food", productName: "Apple", price: 2 },
  { category: "food", productName: "Bread", price: 1.5 },
];

app.get("/", (_req, res) => {
  res.send("Welcome to the server");
});

const result = (req, res, next) => {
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

  next()
}

app.get("/products", result, (_req, res) => {
  res.send(result)
});

const statistics = (req, res) => {
  const category = req.params.category;

  const filtered = products.filter((p) => p.category === category);

  const total = filtered.reduce((sum, p) => sum + p.price, 0);
  const avg = total / filtered.length;

  res.json({
    category,
    count: filtered.length,
    averagePrice: avg,
  });
};

app.use((_req, _res, next) => {
  next()
});

app.get("/statistic/:category", statistics, (_req, res) => {
  res.send(statistics)
});

const add = (req,res) => {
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
}

app.use((_req,_res,next) => {
  next()
})

app.get("/add", add, (req, res) => {
      res.send(add);
});

app.get("/remove", (req, res) => {
  const { productName } = req.query;

  const index = products.findIndex((p) => p.productName === productName);

  products.splice(index, 1);

  res.send("Product removed successfully");
});

app.get("/users/admin", (_req, res) => {
  res.send("Admin page");
});

app.use((_req, res) => {
  res.status(404).send("404 Page not found");
});

app.get("/home", (_req, res) => {
    res.redirect("/")
})

app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});