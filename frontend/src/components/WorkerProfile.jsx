import React, { useEffect, useState } from "react";
import api from "../api/axiosInstance";
import { useParams, useNavigate } from "react-router-dom";

export default function WorkerProfile() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [details, setDetails] = useState(null);
  const [payment, setPayment] = useState({ amount: "", description: "" });

  const [bank, setBank] = useState({
    account_name: "",
    account_number: "",
    ifsc_code: "",
  });

  const today = new Date();
  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth());

  // ==========================================
  // FETCH WORKER DETAILS
  // ==========================================
  const fetchWorkerDetails = async () => {
    try {
      const res = await api.get(`/worker/${id}`);
      setDetails(res.data);

      setBank({
        account_name: res.data.worker.account_name || "",
        account_number: res.data.worker.account_number || "",
        ifsc_code: res.data.worker.ifsc_code || "",
      });
    } catch (err) {
      alert("Failed to load worker details ❌");
    }
  };

  useEffect(() => {
    fetchWorkerDetails();
  }, []);

  if (!details) return <h2 style={{ color: "white" }}>Loading...</h2>;

  const { worker, attendance, payments } = details;

  // Map for status lookup
  const attendanceMap = {};
  attendance.forEach((a) => {
    attendanceMap[a.date] = a.status;
  });

  // ==========================================
  // GENERATE MONTH DAYS
  // ==========================================
  const getMonthDays = (year, month) => {
    const days = [];
    const firstDay = new Date(year, month, 1).getDay();
    const totalDays = new Date(year, month + 1, 0).getDate();

    for (let i = 0; i < firstDay; i++) days.push(null);
    for (let d = 1; d <= totalDays; d++) days.push(d);

    return days;
  };

  const monthDays = getMonthDays(year, month);

  // ==========================================
  // ⭐ 3-CLICK TOGGLE ATTENDANCE (P → A → none)
  // ==========================================
  const handleDateClick = async (day) => {
    if (!day) return;

    const date = `${year}-${String(month + 1).padStart(2, "0")}-${String(
      day
    ).padStart(2, "0")}`;

    const current = attendanceMap[date]; // P, A, or undefined
    let nextStatus = "";

    if (!current) nextStatus = "P"; // First click → Present
    else if (current === "P") nextStatus = "A"; // Second click → Absent
    else nextStatus = ""; // Third click → Clear entry

    try {
      await api.post("/attendance/mark", {
        worker_id: id,
        date,
        status: nextStatus,
      });
      fetchWorkerDetails();
    } catch (err) {
      alert("Failed to update attendance ❌");
    }
  };

  // ==========================================
  // ADD PAYMENT
  // ==========================================
  const addPayment = async () => {
    if (!payment.amount) return alert("Enter amount!");

    try {
      await api.post("/payments/add", {
        worker_id: id,
        amount: payment.amount,
        description: payment.description,
      });

      setPayment({ amount: "", description: "" });
      fetchWorkerDetails();
      alert("Payment added successfully!");
    } catch {
      alert("Error adding payment ❌");
    }
  };

  // ==========================================
  // SAVE BANK DETAILS
  // ==========================================
  const saveBankDetails = async () => {
    try {
      await api.post("/worker/update-bank", {
        worker_id: id,
        ...bank,
      });

      fetchWorkerDetails();
      alert("Bank details updated!");
    } catch {
      alert("Failed to update bank info ❌");
    }
  };

  // Calculate salary
  const presentDays = attendance.filter((a) => a.status === "P").length;
  const totalEarned = presentDays * worker.daily_salary;

  // ==========================================
  // UI START
  // ==========================================
  return (
    <div style={{ padding: "30px", background: "#121212", color: "white", minHeight: "100vh" }}>

      <button onClick={() => navigate(-1)} style={{ marginBottom: "20px" }}>
        ⬅ Back
      </button>

      <h1>👤 {worker.name}'s Profile</h1>

      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>

        {/* LEFT — Worker Info */}
        <div style={{ background: "#1e1e1e", padding: "20px", width: "260px", borderRadius: "10px" }}>
          <img
            src={worker.profile_pic}
            alt=""
            style={{ width: "120px", height: "120px", borderRadius: "50%", objectFit: "cover" }}
          />

          <h2>{worker.name}</h2>
          <p>📞 {worker.phone}</p>
          <p>👷 Type: {worker.worker_type}</p>
          <p>📅 Joined: {worker.date_of_joining}</p>
          <p>💰 ₹{worker.daily_salary}/day</p>

          <p>✔ Present: {presentDays}</p>
          <p>❌ Absent: {attendance.length - presentDays}</p>

          <h3>💵 Total Earned: ₹{totalEarned}</h3>

          <hr />

          <h3>🏦 Bank Details</h3>

          <input
            type="text"
            placeholder="Account Holder Name"
            value={bank.account_name}
            onChange={(e) => setBank({ ...bank, account_name: e.target.value })}
            style={{ width: "100%", marginBottom: "8px", padding: "8px" }}
          />

          <input
            type="text"
            placeholder="Account Number"
            value={bank.account_number}
            onChange={(e) => setBank({ ...bank, account_number: e.target.value })}
            style={{ width: "100%", marginBottom: "8px", padding: "8px" }}
          />

          <input
            type="text"
            placeholder="IFSC Code"
            value={bank.ifsc_code}
            onChange={(e) => setBank({ ...bank, ifsc_code: e.target.value })}
            style={{ width: "100%", marginBottom: "8px", padding: "8px" }}
          />

          <button
            onClick={saveBankDetails}
            style={{ width: "100%", padding: "10px", background: "#4caf50" }}
          >
            Save Bank Info
          </button>
        </div>

        {/* MIDDLE — Attendance Calendar */}
        <div style={{ background: "#1e1e1e", padding: "20px", flex: 1, borderRadius: "10px" }}>
          <h2>📅 Attendance Calendar</h2>

          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <button onClick={() => setMonth(month - 1)}>&lt;</button>
            <h3>
              {new Date(year, month).toLocaleString("en-US", {
                month: "long",
                year: "numeric",
              })}
            </h3>
            <button onClick={() => setMonth(month + 1)}>&gt;</button>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(7, 1fr)",
              gap: "10px",
              marginTop: "10px",
            }}
          >
            {monthDays.map((day, index) => {
              if (!day)
                return <div key={index} style={{ height: "40px" }}></div>;

              const dateKey = `${year}-${String(month + 1).padStart(
                2,
                "0"
              )}-${String(day).padStart(2, "0")}`;

              const status = attendanceMap[dateKey];

              return (
                <div
                  key={index}
                  onClick={() => handleDateClick(day)}
                  style={{
                    height: "40px",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    background:
                      status === "P"
                        ? "green"
                        : status === "A"
                        ? "red"
                        : "#333",
                    borderRadius: "5px",
                    cursor: "pointer",
                  }}
                >
                  {day}
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT — Payments */}
        <div style={{ background: "#1e1e1e", padding: "20px", width: "300px", borderRadius: "10px" }}>
          <h2>💸 Payments</h2>

          <input
            type="number"
            placeholder="Amount"
            value={payment.amount}
            onChange={(e) =>
              setPayment({ ...payment, amount: e.target.value })
            }
            style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
          />

          <input
            type="text"
            placeholder="Description"
            value={payment.description}
            onChange={(e) =>
              setPayment({ ...payment, description: e.target.value })
            }
            style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
          />

          <button
            onClick={addPayment}
            style={{
              width: "100%",
              padding: "10px",
              background: "#4caf50",
              border: "none",
            }}
          >
            Add Payment
          </button>

          <hr />

          <h3>📜 Payment History</h3>

          {payments.length === 0 ? (
            <p>No payments yet</p>
          ) : (
            payments.map((p) => (
              <div key={p.id} style={{ padding: "8px 0" }}>
                <b>₹{p.amount}</b> — {p.date}
                <br />
                <small>{p.description}</small>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
