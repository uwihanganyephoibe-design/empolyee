import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const API = "https://empolyee-7bml.onrender.com/";

export default function Login() {
  const [user_name, setUserName] = useState("");
  const [user_password, setUserPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const login = async (e) => {
    e.preventDefault();
    setMessage("Checking login...");
    setLoading(true);

    try {
      const res = await axios.post(
        API + "/login",
        {
          user_name,
          user_password,
          username: user_name,
          password: user_password,
        },
        { withCredentials: true }
      );

      if (res.data.success) {
        localStorage.setItem("user_name", res.data.user.user_name);
        setMessage("Login successful");
        navigate("/dashboard");
      } else {
        setMessage(res.data.message);
      }
    } catch (err) {
      setMessage(err.response?.data?.message || "Backend is not running on port 5000.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page center-page">
      <form className="form-box" onSubmit={login}>
        <h2>HRMS Login</h2>
        <input
          type="text"
          placeholder="User name"
          value={user_name}
          onChange={(e) => setUserName(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={user_password}
          onChange={(e) => setUserPassword(e.target.value)}
          required
        />
        <button type="submit" disabled={loading}>
          {loading ? "Login..." : "Login"}
        </button>
        <button type="button" className="secondary-button" onClick={() => navigate("/register")}>
          Create account
        </button>
        {message && <p className="message">{message}</p>}
      </form>
    </div>
  );
}
