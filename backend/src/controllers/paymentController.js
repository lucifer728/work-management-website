import { db } from "../utils/db.js";


// ⭐ ADD PAYMENT
export const addPayment = (req, res) => {
  const { worker_id, amount, description } = req.body;

  if (!worker_id || !amount) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  const q = `
    INSERT INTO payments (worker_id, amount, description, date)
    VALUES (?, ?, ?, NOW())
  `;

  db.query(q, [worker_id, amount, description], (err) => {
    if (err) {
      console.error("❌ Payment insert error:", err);
      return res.status(500).json({ message: "Payment insert error" });
    }

    res.status(200).json({ message: "Payment added successfully!" });
  });
};



// ⭐ GET PAYMENT HISTORY FOR WORKER
export const getPayments = (req, res) => {
  const workerId = req.params.id;

  const q = `
    SELECT * FROM payments 
    WHERE worker_id = ? 
    ORDER BY date DESC
  `;

  db.query(q, [workerId], (err, rows) => {
    if (err) {
      console.error("❌ Payment fetch error:", err);
      return res.status(500).json({ message: "Payment fetch error" });
    }

    res.status(200).json(rows);
  });
};
