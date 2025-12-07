import React, { useEffect, useState } from "react";
import api from "../api/axiosInstance";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const [workers, setWorkers] = useState([]);
  const [form, setForm] = useState({
  name: "",
  phone: "",
  date_of_joining: "",
  worker_type: "",
  daily_salary: "",
});

  const [profilePic, setProfilePic] = useState(null);

  const navigate = useNavigate();

  const fetchWorkers = async () => {
    try {
      const res = await api.get("/workers");
      setWorkers(res.data);
    } catch (err) {
      alert("Failed to fetch workers ❌");
    }
  };

  useEffect(() => {
    fetchWorkers();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAddWorker = async () => {
    try {
      const formData = new FormData();
      Object.keys(form).forEach((key) => formData.append(key, form[key]));
      if (profilePic) formData.append("profile_pic", profilePic);

      await api.post("/workers", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert("✅ Worker added successfully!");
      setForm({
        name: "",
    phone: "",
    date_of_joining: "",
    worker_type: "",
    daily_salary: "",
      });
      setProfilePic(null);
      fetchWorkers();
    } catch (err) {
      console.error("Error adding worker:", err);
      alert("Failed to add worker ❌");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this worker?")) return;
    try {
      await api.delete(`/workers/${id}`);
      alert("🗑️ Worker deleted successfully!");
      fetchWorkers();
    } catch (err) {
      console.error("Delete error:", err);
      alert("Failed to delete worker ❌");
    }
  };

  return (
    <div style={{ padding: "30px", backgroundColor: "#121212", color: "white", minHeight: "100vh" }}>
      <h1>👷 Worker Management Dashboard</h1>

      {/* Form */}
      <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
        <input type="text" placeholder="Name" name="name" value={form.name} onChange={handleChange} />
       <input type="text" placeholder="Phone" name="phone" value={form.phone} onChange={handleChange} />
        

       <input type="date"name="date_of_joining"value={form.date_of_joining}onChange={handleChange}/>
       <select name="worker_type" value={form.worker_type} onChange={handleChange}>
            <option value="">Select Type</option>
            <option value="Mistri">Mistri</option>
            <option value="Labour">Labour</option>
        </select>
         <input type="file" accept="image/*" onChange={(e) => setProfilePic(e.target.files[0])} />
        <input type="number" placeholder="Daily Salary" name="daily_salary" value={form.daily_salary} onChange={handleChange} />
    
        <button onClick={handleAddWorker} style={{ padding: "10px", background: "#4caf50", color: "white", border: "none" }}>
          Add Worker
        </button>
      </div>

      {/* Worker List */}
      <h2 style={{ marginTop: "40px" }}>👷 Worker List</h2>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", marginTop: "20px" }}>
        {workers.length === 0 ? (
          <p>No workers found 😐</p>
        ) : (
          workers.map((w) => (
            <div
              key={w.id}
              style={{
                background: "#1e1e1e",
                padding: "20px",
                borderRadius: "10px",
                width: "220px",
                textAlign: "center",
                position: "relative",
                cursor: "pointer",
              }}
              onClick={() => navigate(`/worker/${w.id}`)}
            >
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleDelete(w.id);
                }}
                style={{
                  position: "absolute",
                  right: "10px",
                  top: "10px",
                  background: "red",
                  border: "none",
                  borderRadius: "50%",
                  color: "white",
                  cursor: "pointer",
                }}
              >
                ❌
              </button>

              <img
                src={
                  w.profile_pic
                    ? `http://localhost:5000${w.profile_pic}`
                    : "https://cdn-icons-png.flaticon.com/512/219/219983.png"
                }
                alt={w.name}
                style={{ width: "80px", height: "80px", borderRadius: "50%", objectFit: "cover" }}
              />
              <h3>{w.name}</h3>
              <p>📞 {w.phone}</p>
              <p>💰 ₹{w.daily_salary}/day</p>
              <p>✅ Type: {w.worker_type}</p>
              <p>✅ Joining Date: {w.date_of_joining}</p>
              
            </div>
          ))
        )}
      </div>
    </div>
  );
}
