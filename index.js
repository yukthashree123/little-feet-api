const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Dummy products data
let products = [
  { id: 1, name: "Baby Stroller", category: "strollers", price: 120, image: "https://images.unsplash.com/photo-1" },
  { id: 2, name: "Baby Bottle", category: "feeding", price: 10, image: "https://images.unsplash.com/photo-2" },
  { id: 3, name: "Baby Toy", category: "toys", price: 15, image: "https://images.unsplash.com/photo-3" },
  { id: 4, name: "Crib", category: "furniture", price: 200, image: "https://images.unsplash.com/photo-4" },
  { id: 5, name: "Pacifier", category: "feeding", price: 5, image: "https://images.unsplash.com/photo-5" },
];

// Routes
app.get("/api/products", (req, res) => {
  // Optional query params: category, search
  const { category, search } = req.query;
  let result = products;

  if (category) {
    result = result.filter(p => p.category.toLowerCase() === category.toLowerCase());
  }

  if (search) {
    result = result.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));
  }

  res.json(result);
});

app.get("/api/products/:id", (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (!product) return res.status(404).json({ message: "Product not found" });
  res.json(product);
});

// Add new product
app.post("/api/products", (req, res) => {
  const { name, category, price, image } = req.body;
  const newProduct = { id: products.length + 1, name, category, price, image };
  products.push(newProduct);
  res.status(201).json(newProduct);
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
