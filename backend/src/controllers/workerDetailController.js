import { db } from "../utils/db.js";

/* ============================================================
   ⭐ 1) Fetch Complete Worker Profile (Details + Attendance + Payments + Banks)
   ============================================================ */
export const getWorkerFullDetails = (req, res) => {
  const workerId = req.params.id;

  // --- WORKER DETAILS ---
  const workerQuery = `
    SELECT id, name, phone, profile_pic, worker_type, date_of_joining,
           daily_salary, account_name, account_number, ifsc_code
    FROM workers WHERE id = ?
  `;

  db.query(workerQuery, [workerId], (err, workerData) => {
    if (err) return res.status(500).json({ message: "Worker fetch error" });
    if (workerData.length === 0)
      return res.status(404).json({ message: "Worker not found" });

    const worker = workerData[0];

    // --- ATTENDANCE ---
    const attendanceQuery = `
      SELECT id, date, status
      FROM attendance
      WHERE worker_id = ?
      ORDER BY date ASC
    `;

    db.query(attendanceQuery, [workerId], (err2, attendance) => {
      if (err2) return res.status(500).json({ message: "Attendance error" });

      // --- PAYMENTS ---
      const paymentQuery = `
        SELECT id, amount, description, date
        FROM payments
        WHERE worker_id = ?
        ORDER BY date DESC
      `;

      db.query(paymentQuery, [workerId], (err3, payments) => {
        if (err3) return res.status(500).json({ message: "Payment error" });

        // --- MULTIPLE BANK ACCOUNTS ---
        const bankQuery = `
          SELECT id, account_name, account_number, ifsc_code
          FROM bank_details
          WHERE worker_id = ?
        `;

        db.query(bankQuery, [workerId], (err4, bankAccounts) => {
          if (err4)
            return res.status(500).json({ message: "Bank details error" });

          // --- FINAL RESPONSE ---
          res.status(200).json({
            worker,
            attendance,
            payments,
            bankAccounts,
          });
        });
      });
    });
  });
};


/* ============================================================
   ⭐ 2) Add New Bank Account (Multiple Accounts Supported)
   ============================================================ */
export const addBankAccount = (req, res) => {
  const { worker_id, account_name, account_number, ifsc_code } = req.body;

  if (!worker_id || !account_name || !account_number || !ifsc_code) {
    return res.status(400).json({ message: "Missing bank fields" });
  }

  const q = `
    INSERT INTO bank_details (worker_id, account_name, account_number, ifsc_code)
    VALUES (?, ?, ?, ?)
  `;

  db.query(q, [worker_id, account_name, account_number, ifsc_code], (err) => {
    if (err) return res.status(500).json({ message: "Bank add error" });

    res.status(200).json({ message: "Bank added successfully!" });
  });
};


/* ============================================================
   ⭐ 3) Update Worker’s Primary Bank (optional)
   ============================================================ */
export const updateBankDetails = (req, res) => {
  const { worker_id, account_name, account_number, ifsc_code } = req.body;

  if (!account_name || !account_number || !ifsc_code)
    return res.status(400).json({ message: "Missing fields" });

  const q = `
    UPDATE workers 
    SET account_name=?, account_number=?, ifsc_code=?
    WHERE id=?
  `;

  db.query(q, [account_name, account_number, ifsc_code, worker_id], (err) => {
    if (err) return res.status(500).json({ message: "Update error" });

    res.status(200).json({ message: "Primary bank updated!" });
  });
};
