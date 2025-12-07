import { db } from "../utils/db.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const registerAdmin = async (req, res) => {
  const { name, email, password } = req.body;

  try {
    // Password hash karte hain
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert admin into database
    const q = "INSERT INTO admins (name, email, password) VALUES (?, ?, ?)";
    db.query(q, [name, email, hashedPassword], (err, result) => {
      if (err) {
        console.error("❌ Error inserting admin:", err);
        return res.status(500).json({ message: "Error creating admin" });
      }
      res.status(200).json({ message: "Admin registered successfully ✅" });
    });
  } catch (error) {
    console.error("❌ Error:", error);
    res.status(500).json({ message: "Error registering admin" });
  }
};

export const loginAdmin = (req, res) => {
  const { email, password } = req.body;

  const q = "SELECT * FROM admins WHERE email = ?";
  db.query(q, [email], async (err, data) => {
    if (err) return res.status(500).json({ message: "Database error" });
    if (data.length === 0)
      return res.status(404).json({ message: "Admin not found" });

    const validPassword = await bcrypt.compare(password, data[0].password);
    if (!validPassword)
      return res.status(401).json({ message: "Invalid password" });

    const token = jwt.sign(
      { id: data[0].id, email: data[0].email },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );
    res.status(200).json({ token });
  });
};

// ✅ Add this new function below:
export const getAdminProfile = (req, res) => {
  try {
    const q = "SELECT id, name, email FROM admins WHERE id = ?";
    db.query(q, [req.user.id], (err, data) => {
      if (err) return res.status(500).json({ message: "Database error" });
      res.status(200).json(data[0]);
    });
  } catch (error) {
    console.error("❌ Profile fetch error:", error);
    res.status(500).json({ message: "Error fetching profile" });
  }
};
