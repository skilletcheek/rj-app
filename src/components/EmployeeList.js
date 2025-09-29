import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import "./EmployeeList.css";

export default function EmployeeList({ employees, onDelete }) {
  const list = Array.isArray(employees) ? employees : [];

  // UI state
  const [q, setQ] = useState("");
  const [dept, setDept] = useState("all");
  const [sortBy, setSortBy] = useState("name-asc"); // name-asc | name-desc | dept-asc

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    return list
      .filter(e =>
        (dept === "all" ? true : e.department === dept) &&
        (s
          ? [e.name, e.email, e.title, e.department]
              .filter(Boolean)
              .some(v => String(v).toLowerCase().includes(s))
          : true)
      )
      .sort((a, b) => {
        const by = sortBy;
        const val = (k, o) => String(o?.[k] ?? "").toLowerCase();
        if (by === "name-asc") return val("name", a).localeCompare(val("name", b));
        if (by === "name-desc") return val("name", b).localeCompare(val("name", a));
        if (by === "dept-asc") return val("department", a).localeCompare(val("department", b));
        return 0;
      });
  }, [list, q, dept, sortBy]);

  if (list.length === 0) {
    return (
      <main className="employee-list">
        <h1>Employee List</h1>
        <p>No employees yet.</p>
        <Link to="/employees/new" className="btn-primary">Add Employee</Link>
      </main>
    );
  }

  const uniqueDepts = ["all", ...Array.from(new Set(list.map(e => e.department).filter(Boolean)))];

  return (
    <main className="employee-list">
      <h1>Employee List</h1>

      <div className="list-toolbar">
        <input
          aria-label="Search employees"
          placeholder="Search name, title, dept…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <select aria-label="Filter by department" value={dept} onChange={(e) => setDept(e.target.value)}>
          {uniqueDepts.map(d => <option key={d} value={d}>{d === "all" ? "All departments" : d}</option>)}
        </select>
        <select aria-label="Sort" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="name-asc">Name (A→Z)</option>
          <option value="name-desc">Name (Z→A)</option>
          <option value="dept-asc">Department (A→Z)</option>
        </select>
        <Link to="/employees/new" className="btn-primary">Add</Link>
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Name</th><th>Email</th><th>Title</th><th>Department</th><th style={{width:160}}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((e) => (
              <tr key={e.id}>
                <td>{e.name}</td>
                <td>{e.email}</td>
                <td>{e.title}</td>
                <td>{e.department}</td>
                <td className="actions">
                  <Link className="btn-link" to={`/employees/edit/${e.id}`}>Edit</Link>
                  <button className="btn-danger" onClick={() => onDelete(e.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
