import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const API = "https://empolyee-7bml.onrender.com/";

export default function Register() {
  const [user_name, setUserName] = useState("");
  const [user_password, setUserPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const register = async (e) => {
    e.preventDefault();

    if (user_password !== confirmPassword) {
      setMessage("Passwords do not match");
      return;
    }

    setMessage("Creating account...");
    setLoading(true);

    try {
      const res = await axios.post(
        API + "/register",
        {
          user_name,
          user_password,
        },
        { withCredentials: true }
      );

      if (res.data.success) {
        setMessage("Account created successfully. You can login now.");
        setTimeout(() => navigate("/login"), 1000);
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
      <form className="form-box" onSubmit={register}>
        <h2>Create Account</h2>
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
        <input
          type="password"
          placeholder="Confirm password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
        />
        <button type="submit" disabled={loading}>
          {loading ? "Creating..." : "Create account"}
        </button>
        <button type="button" className="secondary-button" onClick={() => navigate("/login")}>
          Back to login
        </button>
        {message && <p className="message">{message}</p>}
      </form>
    </div>
  );
}
