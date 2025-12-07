import express from "express";
import { addBank, getBank, deleteBank } from "../controllers/bankController.js";

const router = express.Router();

router.post("/add", addBank);       // Add bank
router.get("/:id", getBank);        // Get all bank accounts of worker
router.delete("/:id", deleteBank);  // Delete bank

export default router;
