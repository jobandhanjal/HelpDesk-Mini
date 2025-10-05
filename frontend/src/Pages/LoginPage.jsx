import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../API/axios"; // Make sure import matches your axios instance

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault(); // Prevent form submission reload
    setError(""); // Reset previous errors

    if (!email || !password) {
      setError("Please enter both email and password.");
      return;
    }

    try {
      const res = await API.post("/auth/login", { email, password });
      console.log("res",res);
      if (res.data && res.data.access_token) {
        console.log("res0");
        localStorage.setItem("token", res.data.access_token);
        localStorage.setItem("role", res.data.role);
        localStorage.setItem("user_id", res.data.id);
        console.log("res1");
        navigate("/dashboard"); // SPA navigation
      } else {
        setError("Login failed. Try again.");
      }
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.detail || "Invalid credentials. Please try again."
      );
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "50px auto", padding: "20px" }}>
      <h2>Login</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <form onSubmit={handleLogin}>
        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ display: "block", width: "100%", margin: "10px 0", padding: "8px" }}
        />
        <input
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ display: "block", width: "100%", margin: "10px 0", padding: "8px" }}
        />
        <button type="submit" style={{ marginTop: "10px", padding: "10px 20px" }}>
          Login
        </button>
      </form>
      <p style={{ marginTop: "10px" }}>
        Don't have an account? <a href="/register">Register here</a>
      </p>
    </div>
  );
}