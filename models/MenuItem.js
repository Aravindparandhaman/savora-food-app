const mongoose = require("mongoose");

const menuItemSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: ["Starters", "Mains", "Pizzas", "Burgers", "Desserts", "Drinks"],
    },
    price: { type: Number, required: true, min: 0 },
    description: { type: String, required: true },
    image: { type: String, required: true },
    rating: { type: Number, default: 0, min: 0, max: 5 },
    prepTime: { type: Number, default: 15 }, // minutes
    calories: { type: Number, default: 0 },
    isVeg: { type: Boolean, default: false },
    isBestseller: { type: Boolean, default: false },
    isAvailable: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("MenuItem", menuItemSchema);
