import React, { useEffect, useState, useContext } from "react";
import { ThemeContext } from "./theme/ThemeContext";

import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import EmployeeForm from "./components/EmployeeForm";
import EmployeeList from "./components/EmployeeList";

function Home() {
  return (
    <main style={{ padding: 16 }}>
      <h1>Home</h1>
      <p>Welcome to rj-app!</p>
    </main>
  );
}

function About() {
  return (
    <main style={{ padding: 16 }}>
      <h1>About</h1>
      <p>About this app.</p>
    </main>
  );
}

export default function App() {
    const { theme, toggle } = useContext(ThemeContext);

  // keep body dataset in sync so CSS can read it
  useEffect(() => {
    document.body.dataset.theme = theme;
  }, [theme]);

  const [employees, setEmployees] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem("employees");
    if (saved) {
      try { setEmployees(JSON.parse(saved)); } catch {}
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("employees", JSON.stringify(employees));
  }, [employees]);

  const handleAddEmployee = (emp) => {
    setEmployees((list) => [...list, { ...emp, id: Date.now() }]);
  };

  const handleDeleteEmployee = (id) => {
    setEmployees((list) => list.filter((e) => e.id !== id));
  };

  return (
    <BrowserRouter>
      <header style={{ padding: 16, borderBottom: "1px solid #eee" }}>
        <nav style={{ display: "flex", gap: 16, alignItems: "center" }}>
  <Link to="/">Home</Link>
  <Link to="/about">About</Link>
  <Link to="/employees/new">Add Employee</Link>
  <Link to="/employees">Employees</Link>

  {/* Little spacer */}
  <div style={{ width: 12 }} />

  <button
    onClick={toggle}
    aria-label="Toggle dark mode"
    style={{
      border: "1px solid rgba(0,0,0,0.08)",
      background: "transparent",
      padding: "6px 10px",
      borderRadius: 8,
      cursor: "pointer",
    }}
  >
    {theme === "light" ? "🌙 Dark" : "☀️ Light"}
  </button>
</nav>

      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route
          path="/employees/new"
          element={<EmployeeForm onAdd={handleAddEmployee} />}
        />
        <Route
          path="/employees"
          element={<EmployeeList employees={employees} onDelete={handleDeleteEmployee} />}
        />
      </Routes>
    </BrowserRouter>
  );
}
