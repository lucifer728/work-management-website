import express from "express";
import { addPayment, getPayments } from "../controllers/paymentController.js";

const router = express.Router();

// ➕ Add Payment
router.post("/add", addPayment);

// 📜 Get all payments of one worker
router.get("/:id", getPayments);

export default router;
