const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
    {
    title: String,
    price: Number,
    salePrice: Number,
    quantity: Number,
    tags: String,
    
    offer: String,
    description: String,
    image: String,
    category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Category",
    required: true
  },
   isBlocked: {
    type: Boolean,
    default: false,
  
  }},
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);