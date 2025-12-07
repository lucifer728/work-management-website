import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import bankRoutes from "./routes/bankRoutes.js";
import paymentRoutes from "./routes/payment.js";
dotenv.config();

import authRoutes from "./routes/auth.js";
import accountRoutes from "./routes/accounts.js";
import workerRoutes from "./routes/workers.js";
import workerDetailRoutes from "./routes/workerDetails.js";
import attendanceRoutes from "./routes/attendance.js";


const app = express();
app.use("/api/bank", bankRoutes);

app.use("/api/payments", paymentRoutes);
app.use(cors({ origin: process.env.FRONTEND_URL }));
app.use(express.json());
app.use("/uploads", express.static("uploads"));
app.use("/api/attendance", attendanceRoutes);

app.use("/api/auth", authRoutes);
app.use("/api/accounts", accountRoutes);
app.use("/api/workers", workerRoutes);
app.use("/api/worker", workerDetailRoutes);

app.get("/", (req, res) => res.send("Backend Running"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
