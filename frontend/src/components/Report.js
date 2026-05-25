import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const API = "https://empolyee-7bml.onrender.com/";

export default function Report() {
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [positions, setPositions] = useState([]);

  const Report = async () => {
    const emp = await axios.get(API + "/employees", { withCredentials: true });
    const dep = await axios.get(API + "/departments", { withCredentials: true });
    const pos = await axios.get(API + "/positions", { withCredentials: true });
    setEmployees(emp.data.employees || []);
    setDepartments(dep.data.departments || []);
    setPositions(pos.data.positions || []);
  };

  useEffect(() => {
    Report();
  }, []);

  return (
    <div className="page">
      <div className="topbar no-print">
        <h1>Report</h1>
        <div>
          <Link to="/dashboard">Dashboard</Link>
        </div>
      </div>

      <div className="summary">
        <div>
          <h3>{employees.length}</h3>
          <p>Employees</p>
        </div>
        <div>
          <h3>{departments.length}</h3>
          <p>Departments</p>
        </div>
        <div>
          <h3>{positions.length}</h3>
          <p>Positions</p>
        </div>
      </div>

      <h2>Employee Report</h2>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Employee</th>
            <th>Gender</th>
            <th>Email</th>
            <th>Telephone</th>
            <th>Department</th>
            <th>Position</th>
            <th>Status</th>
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
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
