const express = require("express");
const router = express.Router();
const Item = require("../models/Item"); // <-- Make sure model path is correct

router.post("/", async (req, res) => {
  console.log("Form received:", req.body); // ✅ Log to confirm
  try {
    const item = new Item(req.body);
    const saved = await item.save();
    console.log("Saved to DB:", saved); // ✅ Log success
    res.status(201).json(saved);
  } catch (error) {
    console.error("Error saving item:", error); // ❌ Log error
    res.status(500).json({ message: "Error saving item" });
  }
});

module.exports = router;
