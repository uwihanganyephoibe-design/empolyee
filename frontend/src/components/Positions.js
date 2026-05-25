import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const API = "https://empolyee-7bml.onrender.com/";

export default function Positions() {
  const [positions, setPositions] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [form, setForm] = useState({
    PostName: "",
    RequiredQualification: "",
    DepartmentID: "",
  });
  const [editId, setEditId] = useState("");
  const [message, setMessage] = useState("");

  const loadData = async () => {
    const dep = await axios.get(API + "/departments", { withCredentials: true });
    const pos = await axios.get(API + "/positions", { withCredentials: true });
    setDepartments(dep.data.departments || []);
    setPositions(pos.data.positions || []);
  };

  useEffect(() => {
    loadData();
  }, []);
  

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const savePosition = async (e) => {
    e.preventDefault();

    if (editId) {
      await axios.put(API + "/positions/" + editId, form, { withCredentials: true });
      setMessage("Position updated");
    } else {
      await axios.post(API + "/positions", form, { withCredentials: true });
      setMessage("Position added");
    }

    setForm({ PostName: "", RequiredQualification: "", DepartmentID: "" });
    setEditId("");
    loadData();
  };

  const editPosition = (position) => {
    setEditId(position.PositionID);
    setForm({
      PostName: position.PostName,
      RequiredQualification: position.RequiredQualification,
      DepartmentID: position.DepartmentID,
    });
  };

  const deletePosition = async (id) => {
    await axios.delete(API + "/positions/" + id, { withCredentials: true });
    setMessage("Position deleted");
    loadData();
  };

  return (
    <div className="page">
      <div className="topbar">
        <h1>Positions</h1>
        <Link to="/dashboard">Dashboard</Link>
      </div>

      <form className="form-grid" onSubmit={savePosition}>
        <input
          name="PostName"
          placeholder="Post name"
          value={form.PostName}
          onChange={handleChange}
          required
        />
        <input
          name="RequiredQualification"
          placeholder="Required qualification"
          value={form.RequiredQualification}
          onChange={handleChange}
          required
        />
        <select
          name="DepartmentID"
          value={form.DepartmentID}
          onChange={handleChange}
          required
        >
          <option value="">Select department</option>
          {departments.map((department) => (
            <option key={department.DepartmentID} value={department.DepartmentID}>
              {department.DepartmentName}
            </option>
          ))}
        </select>
        <button type="submit">{editId ? "Update" : "Save"}</button>
      </form>

      {message && <p className="message">{message}</p>}

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Post Name</th>
            <th>Qualification</th>
            <th>Department</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {positions.map((position) => (
            <tr key={position.PositionID}>
              <td>{position.PositionID}</td>
              <td>{position.PostName}</td>
              <td>{position.RequiredQualification}</td>
              <td>{position.DepartmentName}</td>
              <td>
                <button onClick={() => editPosition(position)}>Edit</button>
                <button onClick={() => deletePosition(position.PositionID)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
