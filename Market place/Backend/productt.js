const express = require("express");
const multer = require("multer");
const path = require("path");
const Product = require("../models/Product");
const jwt = require("jsonwebtoken");
const config = require("../config");

const router = express.Router();

// Multer setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, "../uploads")),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname)
});
const upload = multer({ storage });

// simple auth middleware
const auth = (req, res, next) => {
  const token = req.header("Authorization")?.split(" ")[1];
  if (!token) return res.status(401).json({ msg: "No token" });
  try {
    const payload = jwt.verify(token, config.JWT_SECRET);
    req.userId = payload.id;
    next();
  } catch (e) {
    return res.status(401).json({ msg: "Invalid token" });
  }
};

// Create product (seller)
router.post("/", auth, upload.array("images", 5), async (req, res) => {
  const { title, description, price } = req.body;
  const imagePaths = (req.files || []).map(f => "/uploads/" + path.basename(f.path));
  const p = new Product({ title, description, price, images: imagePaths, seller: req.userId });
  await p.save();
  res.json(p);
});

// List products
router.get("/", async (req, res) => {
  const products = await Product.find().populate("seller", "name email");
  res.json(products);
});

// Get product
router.get("/:id", async (req, res) => {
  const p = await Product.findById(req.params.id).populate("seller", "name email");
  if (!p) return res.status(404).json({ msg: "Not found" });
  res.json(p);
});

// Delete (seller)
router.delete("/:id", auth, async (req, res) => {
  const p = await Product.findById(req.params.id);
  if (!p) return res.status(404).json({ msg: "Not found" });
  if (p.seller.toString() !== req.userId) return res.status(403).json({ msg: "Not allowed" });
  await p.remove();
  res.json({ msg: "Deleted" });
});

module.exports = router;
