import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    role: "",
    department: "",
    status: "Active"
  });

  const [records, setRecords] = useState([]);

  useEffect(() => {
    const storedData = JSON.parse(localStorage.getItem("users"));
    if (storedData) {
      setRecords(storedData);
    }
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const { name, email, phone, role, department, status } = formData;

    if (!name || !email || !phone || !role || !department || !status) {
      alert("Please fill all fields");
      return;
    }

    const newRecord = {
      ...formData,
      id: Date.now()
    };

    const newRecords = [...records, newRecord];
    setRecords(newRecords);
    localStorage.setItem("users", JSON.stringify(newRecords));

    setFormData({
      name: "",
      email: "",
      phone: "",
      role: "",
      department: "",
      status: "Active"
    });
  };

  const deleteRecord = (id) => {
    const updated = records.filter((item) => item.id !== id);
    setRecords(updated);
    localStorage.setItem("users", JSON.stringify(updated));
  };

  const clearAll = () => {
    setRecords([]);
    localStorage.removeItem("users");
  };

  return (
    <div className="app-shell">
      <div className="container">
        <div className="header-card">
          <p className="tag">User Management</p>
          <h1>Form Data Manager</h1>
          <p className="subtitle">
            Add, view, and manage user records in a simple and clean interface.
          </p>
        </div>

        <div className="content-grid">
          <div className="card">
            <h2>Add New User</h2>
            <form onSubmit={handleSubmit} className="form">
              <div className="field">
                <label>Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter full name"
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>

              <div className="field">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter email address"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>

              <div className="field">
                <label>Phone</label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="Enter phone number"
                  value={formData.phone}
                  onChange={handleChange}
                />
              </div>

              <div className="field">
                <label>Role</label>
                <input
                  type="text"
                  name="role"
                  placeholder="Enter job role"
                  value={formData.role}
                  onChange={handleChange}
                />
              </div>

              <div className="field">
                <label>Department</label>
                <input
                  type="text"
                  name="department"
                  placeholder="Enter department"
                  value={formData.department}
                  onChange={handleChange}
                />
              </div>

              <div className="field">
                <label>Status</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                  <option value="On Leave">On Leave</option>
                </select>
              </div>

              <button type="submit" className="primary-btn">
                Add Record
              </button>
            </form>
          </div>

          <div className="card">
            <div className="table-header">
              <h2>Stored Records</h2>
              {records.length > 0 && (
                <button className="clear-btn" onClick={clearAll}>
                  Clear All
                </button>
              )}
            </div>

            {records.length === 0 ? (
              <div className="empty-state">
                <p>No records available</p>
                <span>Add a user from the form to see data here.</span>
              </div>
            ) : (
              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Phone</th>
                      <th>Role</th>
                      <th>Department</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {records.map((item) => (
                      <tr key={item.id}>
                        <td>{item.name}</td>
                        <td>{item.email}</td>
                        <td>{item.phone}</td>
                        <td>{item.role}</td>
                        <td>{item.department}</td>
                        <td>
                          <span
                            className={`status-badge ${item.status
                              .toLowerCase()
                              .replace(" ", "-")}`}
                          >
                            {item.status}
                          </span>
                        </td>
                        <td>
                          <button
                            className="delete-btn"
                            onClick={() => deleteRecord(item.id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;