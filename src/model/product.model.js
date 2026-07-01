const { Schema, model } = require("mongoose");

const productSchema = new Schema(
  {
    product: {
      type: String,
      trim: true,
      lowercase: true,
    },
    price: {
      type: Number,
    },
    discount: {
      type: Number,
      default: 0,
    },
    amount: {
      type: Number,
    },
    color: {
      type: String,
      trim: true,
      lowercase: true,
    },
  },
  { timestamps: true },
);

const ProductModel = model("Product", productSchema);
module.exports = ProductModel;
