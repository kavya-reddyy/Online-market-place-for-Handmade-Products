const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const config = require("./config");
const authRoutes = require("./routes/auth");
const productRoutes = require("./routes/products");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

mongoose.connect(config.MONGO_URI, {
  useNewUrlParser: true, useUnifiedTopology: true
}).then(() => console.log("MongoDB connected"))
  .catch(err => console.error(err));

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);

app.get("/", (req, res) => res.send("Handmade Marketplace API"));

app.listen(config.PORT, () => console.log(`Server running on ${config.PORT}`));
