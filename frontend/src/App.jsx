import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./components/Login";
import Register from "./components/Register";
import Dashboard from "./components/Dashboard";
import Contractors from "./components/Contractors";
import Workers from "./components/Workers";
import WorkerProfile from "./components/WorkerProfile";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Default Route */}
        <Route path="/" element={<Login />} />

        {/* Auth Routes */}
        <Route path="/register" element={<Register />} />

        {/* Main Dashboard */}
        <Route path="/dashboard" element={<Dashboard />} />

        {/* Contractors */}
        <Route path="/contractors" element={<Contractors />} />

        {/* Workers */}
        <Route path="/workers" element={<Workers />} />

        {/* Worker Profile (Single Worker Detail Page) */}
        <Route path="/worker/:id" element={<WorkerProfile />} />

      </Routes>
    </BrowserRouter>
  );
}
