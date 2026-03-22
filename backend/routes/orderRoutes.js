import express from "express";
import Order from "../models/order.js";

const router = express.Router();

// POST /api/orders — Save a new order
router.post("/", async (req, res) => {
  try {
    const { name, address, city, pincode, phone1, phone2, totalAmount, products } = req.body;

    // Basic validation on backend too
    if (!name || !address || !city || !pincode || !phone1 || !totalAmount) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    if (!products || products.length === 0) {
      return res.status(400).json({ message: "No products in order" });
    }

    const newOrder = new Order({
      name,
      address,
      city,
      pincode,
      phone1,
      phone2: phone2 || "",
      totalAmount,
      products,
    });

    await newOrder.save();
    res.status(201).json({ message: "Order placed successfully!", orderId: newOrder._id });

  } catch (err) {
    console.error("Order save error:", err);
    res.status(500).json({ message: "Error saving order", error: err.message });
  }
});

// GET /api/orders — Get all orders (for admin or order history)
router.get("/", async (req, res) => {
  try {
    const orders = await Order.find().sort({ date: -1 });
    res.status(200).json(orders);
  } catch (err) {
    console.error("Order fetch error:", err);
    res.status(500).json({ message: "Error fetching orders", error: err.message });
  }
});

// GET /api/orders/:id — Get single order by ID
router.get("/:id", async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });
    res.status(200).json(order);
  } catch (err) {
    console.error("Order fetch error:", err);
    res.status(500).json({ message: "Error fetching order", error: err.message });
  }
});

export default router;