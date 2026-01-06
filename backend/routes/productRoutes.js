const express = require("express");
const Product = require("../models/Product");

const router = express.Router();

router.get("/", async (req, res) => {
  const products = await Product.find().limit(10);
  res.json(products);
});

module.exports = router;