import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const API = "https://empolyee-7bml.onrender.com/";

export default function Employees() {
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [positions, setPositions] = useState([]);
  const [editId, setEditId] = useState("");
  const [message, setMessage] = useState("");
  const [form, setForm] = useState({
    EmpFirstName: "",
    EmpLastName: "",
    EmpGender: "",
    EmpDateOfBirth: "",
    EmpEmail: "",
    EmpTelephone: "",
    EmpAddress: "",
    EmpHireDate: "",
    EmpStatus: "Active",
    DepartmentID: "",
    PositionID: "",
  });

  const loadData = async () => {
    const emp = await axios.get(API + "/employees", { withCredentials: true });
    const dep = await axios.get(API + "/departments", { withCredentials: true });
    const pos = await axios.get(API + "/positions", { withCredentials: true });
    setEmployees(emp.data.employees || []);
    setDepartments(dep.data.departments || []);
    setPositions(pos.data.positions || []);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const saveEmployee = async (e) => {
    e.preventDefault();

    if (editId) {
      await axios.put(API + "/employees/" + editId, form, { withCredentials: true });
      setMessage("Employee updated");
    } else {
      await axios.post(API + "/employees", form, { withCredentials: true });
      setMessage("Employee added");
    }

    clearForm();
    loadData();
  };

  const clearForm = () => {
    setEditId("");
    setForm({
      EmpFirstName: "",
      EmpLastName: "",
      EmpGender: "",
      EmpDateOfBirth: "",
      EmpEmail: "",
      EmpTelephone: "",
      EmpAddress: "",
      EmpHireDate: "",
      EmpStatus: "Active",
      DepartmentID: "",
      PositionID: "",
    });
  };

  const editEmployee = (employee) => {
    setEditId(employee.EmployeeID);
    setForm({
      EmpFirstName: employee.EmpFirstName,
      EmpLastName: employee.EmpLastName,
      EmpGender: employee.EmpGender,
      EmpDateOfBirth: String(employee.EmpDateOfBirth).substring(0, 10),
      EmpEmail: employee.EmpEmail,
      EmpTelephone: employee.EmpTelephone,
      EmpAddress: employee.EmpAddress,
      EmpHireDate: String(employee.EmpHireDate).substring(0, 10),
      EmpStatus: employee.EmpStatus,
      DepartmentID: employee.DepartmentID,
      PositionID: employee.PositionID,
    });
  };

  const deleteEmployee = async (id) => {
    await axios.delete(API + "/employees/" + id, { withCredentials: true });
    setMessage("Employee deleted");
    loadData();
  };

  return (
    <div className="page">
      <div className="topbar">
        <h1>Employment</h1>
        <Link to="/dashboard">Dashboard</Link>
      </div>

      <form className="form-grid" onSubmit={saveEmployee}>
        <input name="EmpFirstName" placeholder="First name" value={form.EmpFirstName} onChange={handleChange} required />
        <input name="EmpLastName" placeholder="Last name" value={form.EmpLastName} onChange={handleChange} required />
        <select name="EmpGender" value={form.EmpGender} onChange={handleChange} required>
          <option value="">Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>
        <input type="date" name="EmpDateOfBirth" value={form.EmpDateOfBirth} onChange={handleChange} required />
        <input type="email" name="EmpEmail" placeholder="Email" value={form.EmpEmail} onChange={handleChange} required />
        <input name="EmpTelephone" placeholder="Telephone" value={form.EmpTelephone} onChange={handleChange} required />
        <input name="EmpAddress" placeholder="Address" value={form.EmpAddress} onChange={handleChange} required />
        <input type="date" name="EmpHireDate" value={form.EmpHireDate} onChange={handleChange} required />
        <select name="EmpStatus" value={form.EmpStatus} onChange={handleChange}>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
          <option value="Suspended">Suspended</option>
        </select>
        <select name="DepartmentID" value={form.DepartmentID} onChange={handleChange} required>
          <option value="">Department</option>
          {departments.map((department) => (
            <option key={department.DepartmentID} value={department.DepartmentID}>
              {department.DepartmentName}
            </option>
          ))}
        </select>
        <select name="PositionID" value={form.PositionID} onChange={handleChange} required>
          <option value="">Position</option>
          {positions.map((position) => (
            <option key={position.PositionID} value={position.PositionID}>
              {position.PostName}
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
            <th>Name</th>
            <th>Gender</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Department</th>
            <th>Position</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((employee) => (
            <tr key={employee.EmployeeID}>
              <td>{employee.EmployeeID}</td>
              <td>{employee.EmpFirstName} {employee.EmpLastName}</td>
              <td>{employee.EmpGender}</td>
              <td>{employee.EmpEmail}</td>
              <td>{employee.EmpTelephone}</td>
              <td>{employee.DepartmentName}</td>
              <td>{employee.PostName}</td>
              <td>{employee.EmpStatus}</td>
              <td>
                <button onClick={() => editEmployee(employee)}>Edit</button>
                <button onClick={() => deleteEmployee(employee.EmployeeID)}>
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
