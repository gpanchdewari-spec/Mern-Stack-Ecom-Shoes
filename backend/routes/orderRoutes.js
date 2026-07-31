import express from "express";
import {
  createOrder,
  getMyOrders,
  getAllOrders,
  updateOrder,
} from "../controllers/orderController.js";

import { protect, admin } from "../middleware/authMiddleware.js";

const router = express.Router();

/* ===========================
   Customer Routes
=========================== */

// Place Order
router.post("/", protect, createOrder);

// Logged-in User Orders
router.get("/my", protect, getMyOrders);

/* ===========================
   Admin Routes
=========================== */

// Get All Orders
router.get("/", protect, admin, getAllOrders);

// Update Order Status
router.put("/:id", protect, admin, updateOrder);

export default router;
