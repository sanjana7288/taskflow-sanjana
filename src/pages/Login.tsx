import { useState } from "react";
import api from "../api/axios";
import { useAuth } from "../hooks/UseAuth";
import { useNavigate } from "react-router-dom";

const Login = ({ darkMode }: any) => {
  const [email, setEmail] = useState("test@example.com");
  const [password, setPassword] = useState("password123");
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      setLoading(true);

      const res = await api.get("/users");

      const user = res.data.find(
        (u: any) => u.email === email && u.password === password
      );

      if (!user) {
        throw new Error("Invalid credentials");
      }

      login({
        token: "mock-token",
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
        },
      });

      navigate("/projects");
    } catch (err: any) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
    padding: 30,
    borderRadius: 12,
    width: 350,
    margin: "100px auto",
    background: darkMode ? "#1e1e1e" : "#fff",
    border: darkMode ? "1px solid #333" : "1px solid #eee",
    boxShadow: darkMode
      ? "0 8px 30px rgba(0,0,0,0.6)"
      : "0 4px 20px rgba(0,0,0,0.1)",
    color: darkMode ? "#fff" : "#000",
  }}>
      <h2>Login</h2>

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{ display: "block", marginBottom: 10, width: "100%" }}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={{ display: "block", marginBottom: 10, width: "100%" }}
      />

      <button onClick={handleLogin} disabled={loading}>
        {loading ? "Logging in..." : "Login"}
      </button>
    </div>
  );
};

export default Login;