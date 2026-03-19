const express = require("express");
const router = express.Router();
const Review = require("../models/Review");
const MenuItem = require("../models/MenuItem");

// GET /api/reviews?menuItem=<id>
router.get("/", async (req, res) => {
  try {
    const filter = req.query.menuItem ? { menuItem: req.query.menuItem } : {};
    const reviews = await Review.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, count: reviews.length, data: reviews });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/reviews
router.post("/", async (req, res) => {
  try {
    const { menuItem, customerName, rating, comment } = req.body;

    const item = await MenuItem.findById(menuItem);
    if (!item) return res.status(404).json({ success: false, message: "Menu item not found" });

    const review = await Review.create({ menuItem, customerName, rating, comment });

    // Recalculate average rating on the menu item
    const allReviews = await Review.find({ menuItem });
    const avg = allReviews.reduce((s, r) => s + r.rating, 0) / allReviews.length;
    await MenuItem.findByIdAndUpdate(menuItem, { rating: parseFloat(avg.toFixed(1)) });

    res.status(201).json({ success: true, data: review });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// DELETE /api/reviews/:id
router.delete("/:id", async (req, res) => {
  try {
    const review = await Review.findByIdAndDelete(req.params.id);
    if (!review) return res.status(404).json({ success: false, message: "Review not found" });
    res.json({ success: true, message: "Review deleted" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
