
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function AdminLayout() {
  const API = import.meta.env.VITE_API_URL;

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (token) {
      navigate("/admin/dashboard");
    }
  }, [navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please fill all fields");
      return;
    }

    try {
      const res = await axios.post(`${API}/auth/login`, {
        email,
        password,
      });

      localStorage.setItem("token", res.data.token);

      navigate("/admin/dashboard");
    } catch (err) {
      const message = err.response?.data;

      if (err.response?.status === 403) {
        alert(message || "Access denied.");
      } else if (err.response?.status === 401) {
        alert(message || "Invalid email or password.");
      } else {
        alert("Server error. Please try again.");
      }
    }
  };

  return (
    <>
      <style>{`
        body {
          margin: 0;
          font-family: 'Segoe UI', sans-serif;
        }

        .wrapper {
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 20px;
          box-sizing: border-box;

          background:
            linear-gradient(
              135deg,
              rgba(181, 18, 27, 0.85),
              rgba(5, 7, 129, 0.85)
            );
        }

        .card {
          width: 100%;
          max-width: 420px;
          padding: 40px;
          box-sizing: border-box;
          border-radius: 18px;
          backdrop-filter: blur(12px);
          background: rgba(255,255,255,0.15);
          box-shadow: 0 10px 40px rgba(0,0,0,0.3);
          text-align: center;
        }

        .title {
          font-size: 28px;
          font-weight: 600;
          color: white;
        }

        .subtitle {
          font-size: 14px;
          color: #e2e8f0;
          margin-bottom: 20px;
        }

        .input {
          width: 100%;
          padding: 12px;
          margin-bottom: 15px;
          border-radius: 10px;
          border: none;
          outline: none;
          box-sizing: border-box;
        }

        .button {
          width: 100%;
          padding: 12px;
          border-radius: 10px;
          border: none;
          font-weight: 600;
          background: linear-gradient(90deg, #3b82f6, #f163bb);
          color: white;
          cursor: pointer;
        }

        .button:hover {
          opacity: 0.9;
        }

        @media (max-width: 480px) {
          .card {
            padding: 25px;
          }

          .title {
            font-size: 24px;
          }
        }
      `}</style>

      <div className="wrapper">
        <form onSubmit={handleLogin} className="card">
          <h2 className="title">Admin Login</h2>

          <p className="subtitle">Welcome SNDF 👋</p>

          <input
            type="email"
            placeholder="Email"
            className="input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            className="input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" className="button">
            Login
          </button>
        </form>
      </div>
    </>
  );
}
