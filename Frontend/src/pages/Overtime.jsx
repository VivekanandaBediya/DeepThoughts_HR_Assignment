import "../styles/Overtime.css";

import { useState } from "react";
import axios from "axios";
import { useEffect } from "react";

function Overtime() {
    const [employees, setEmployees] = useState([]);
    const [form, setForm] = useState({workerId: "",date: "",hours: "",reason: ""});

    useEffect(() => {
      axios.get("http://localhost:5000/api/employees").then(res => {
      console.log(res.data); // check karo
      setEmployees(res.data);
    }).catch(err => console.log(err));
    }, []);

  const handleSubmit = async () => {
    const { workerId, date, hours, reason } = form;

    // Required
    if (!workerId || !date || !hours || !reason) {
      return alert("All fields are required");
    }

    // Hours
    if (hours < 1 || hours > 6) {
      return alert("Overtime must be 1–6 hours");
    }

    // Date validation
    const today = new Date();
    const inputDate = new Date(date);

    if (inputDate > today) {
      return alert("Date cannot be future");
    }

    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(today.getDate() - 7);

    if (inputDate < sevenDaysAgo) {
      return alert("Date cannot be older than 7 days");
    }

    // Reason
    if (reason.length < 10) {
      return alert("Reason must be at least 10 characters");
    }

    try {
      await axios.post("http://localhost:5000/api/overtime", form);
      alert("Overtime submitted successfully");
    } catch (err) {
      alert(err.response?.data?.msg || "Error");
    }
  };

  return (
    <div className="overtime-container">
      <h2 className="heading">Overtime Entry</h2>
      <div className="overtime-form">

      <select onChange={(e) => setForm({ ...form, workerId: e.target.value })}>
        <option value="">Select Worker</option>
        {employees.map(emp => (
        <option key={emp.id} value={emp.id}>
        {emp.nama_pegawai || emp.name || emp.fullname}
        </option>
        ))}
      </select>

      <input type="date" onChange={(e) => setForm({ ...form, date: e.target.value })}/>

      <input type="number" placeholder="Hours" onChange={(e) => setForm({ ...form, hours: e.target.value })}/>

      <textarea placeholder="Reason" onChange={(e) => setForm({ ...form, reason: e.target.value })}/>

      <button onClick={handleSubmit}>Submit</button>
      </div>
    </div>
  );
}

export default Overtime;