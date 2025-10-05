import { useState } from "react";
import api from "../API/axios";   // no curly braces



export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {
    try {
      await api.post("/auth/register", { 
        email, 
        password, 
        role: "user"   // ✅ add this
        });
      alert("Registration successful! Please login.");
      window.location.href = "/login";
    } catch (err) {
      console.error(err);
      alert("Registration failed.");
    }
  };

  return (
    <div>
      <h2>Register</h2>
      <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
      <input placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
      <button onClick={handleRegister}>Register</button>
      <p>
        Already have an account? <a href="/login">Login here</a>
      </p>
    </div>
  );
}
