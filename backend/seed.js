const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Product = require("./models/Product");

dotenv.config();

const products = [
  { name: "Wireless Headphones", price: 2999, image: "headphones.jpg" },
  { name: "Smart Watch", price: 4999, image: "watch.jpg" },
  { name: "Laptop Bag", price: 1299, image: "bag.jpg" },
  { name: "USB Cable", price: 299, image: "cable.jpg" },
  { name: "Bluetooth Speaker", price: 1999, image: "speaker.jpg" },
  { name: "Phone Case", price: 499, image: "case.jpg" },
  { name: "Wireless Mouse", price: 799, image: "mouse.jpg" },
  { name: "Keyboard", price: 1599, image: "keyboard.jpg" },
  { name: "Power Bank", price: 1299, image: "powerbank.jpg" },
  { name: "Webcam", price: 2499, image: "webcam.jpg" },
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected");

    await Product.deleteMany({});
    console.log("Existing products deleted");

    await Product.insertMany(products);
    console.log("10 products added successfully");

    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedDB();
