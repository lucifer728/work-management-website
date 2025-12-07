import express from "express";
import { 
  getWorkerFullDetails, 
  updateBankDetails 
} from "../controllers/workerDetailController.js";

const router = express.Router();

router.get("/:id", getWorkerFullDetails);
router.post("/update-bank", updateBankDetails);

export default router;
