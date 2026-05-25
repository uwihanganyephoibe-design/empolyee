import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const API = "https://empolyee-7bml.onrender.com/";

export default function Departments() {
  const [departments, setDepartments] = useState([]);
  const [DepartmentName, setDepartmentName] = useState("");
  const [editId, setEditId] = useState("");
  const [message, setMessage] = useState("");

  const loadDepartments = async () => {
    const res = await axios.get(API + "/departments", { withCredentials: true });
    setDepartments(res.data.departments || []);
  };

  useEffect(() => {
    loadDepartments();
  }, []);

  const saveDepartment = async (e) => {
    e.preventDefault();

    if (editId) {
      await axios.put(
        API + "/departments/" + editId,
        { DepartmentName },
        { withCredentials: true }
      );
      setMessage("Department updated");
    } else {
      await axios.post(
        API + "/departments",
        { DepartmentName },
        { withCredentials: true }
      );
      setMessage("Department added");
    }

    setDepartmentName("");
    setEditId("");
    loadDepartments();
  };

  const editDepartment = (department) => {
    setEditId(department.DepartmentID);
    setDepartmentName(department.DepartmentName);
  };

  const deleteDepartment = async (id) => {
    await axios.delete(API + "/departments/" + id, { withCredentials: true });
    setMessage("Department deleted");
    loadDepartments();
  };

  return (
    <div className="page">
      <div className="topbar">
        <h1>Department</h1>
        <Link to="/dashboard">Dashboard</Link>
      </div>

      <form className="form-row" onSubmit={saveDepartment}>
        <input
          type="text"
          placeholder="Department name"
          value={DepartmentName}
          onChange={(e) => setDepartmentName(e.target.value)}
          required
        />
        <button type="submit">{editId ? "Update" : "Save"}</button>
      </form>

      {message && <p className="message">{message}</p>}

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Department Name</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {departments.map((department) => (
            <tr key={department.DepartmentID}>
              <td>{department.DepartmentID}</td>
              <td>{department.DepartmentName}</td>
              <td>
                <button onClick={() => editDepartment(department)}>Edit</button>
                <button onClick={() => deleteDepartment(department.DepartmentID)}>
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
