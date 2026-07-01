const dotenv = require("dotenv");
dotenv.config();

const mongoose = require("mongoose");
mongoose
  .connect(process.env.DB)
  .then(() => console.log("connected succussfully"))
  .catch((err) => console.log("error while connecting"));

const express = require("express");
const app = express();

app.listen(process.env.PORT || 8080, () => {
  console.log(`port running on ${process.env.PORT}`);
});

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

const {
  createProduct,
  getProduct,
  updateProduct,
  deleteProduct,
} = require("./controller/product.controller");

app.post("/product", createProduct);
app.get("/product", getProduct);
app.put("/product/:id", updateProduct);
app.delete("/product/:id", deleteProduct);
