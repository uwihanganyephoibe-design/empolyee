import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const API = "https://empolyee-7bml.onrender.com/";

export default function Dashboard() {
  
  const navigate = useNavigate();
  const userName = localStorage.getItem("user_name") || "User";


  const logout = async () => {
    await axios.get(API + "/logout", { withCredentials: true });
    localStorage.removeItem("user_name");
    navigate("/login");
  };

  return (
    <div className="page">
      <div className="topbar">
        <h1>HRMS Dashboard</h1>
        <div className="topbar-actions">
          <span className="welcome-text">Welcome, {userName}</span>
          <button onClick={logout}>Logout</button>
        </div>
      </div>

      <div className="menu">
        <Link to="/employees">Employment</Link>
        <Link to="/departments">Department</Link>
        <Link to="/positions">Positions</Link>
        <Link to="/report">Report</Link>
      </div>
    </div>
  );
}
