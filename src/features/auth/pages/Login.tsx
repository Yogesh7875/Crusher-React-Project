import { useState } from "react";
import { loginApi } from "../auth.api";
import "./login.css";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async () => {
    if (!email || !password) return;

    try {
      setLoading(true);
      debugger;
      const res = await loginApi({
        Email: email,
        PasswordHash: password,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("userId", res.data.userId.toString());
      localStorage.setItem("expiresIn", res.data.expiresIn.toString());

      navigate("/dashboard", { replace: true });

    } catch (error) {
      console.error("Login failed", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        {/* LEFT IMAGE */}
        <div className="login-image">
          <img
            src="https://t4.ftcdn.net/jpg/01/19/34/31/240_F_119343123_YT9HBAB730L5vZpBVbgePCWZldByF0ye.jpg"
            alt="Crusher"
          />
        </div>

        {/* RIGHT FORM */}
        <div className="login-form">
          <h2>GREY CRUSHER</h2>

          <label>Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button onClick={handleLogin} disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </div>
      </div>
    </div>
  );
}
