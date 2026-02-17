import { useState } from "react";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import "./LoginForm.css";

export default function LoginForm({
  onSwitchToRegister,
  onSwitchToForgotPassword,
  onLoginSuccess,
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("https://sevaramjewellers.com/sevaramjwellers/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const text = await res.text();
      const data = JSON.parse(text);

      if (!res.ok) {
        throw new Error(data.message || "Login failed");
      }

      /* ✅ Save token & user (adjust keys if backend differs) */
      if (data.token) {
        localStorage.setItem("token", data.token);
      }

      if (data.user) {
        localStorage.setItem("user", JSON.stringify(data.user));
      }

      onLoginSuccess(); // 🔥 parent decides what happens next
    } catch (err) {
      console.error(err);
      setError(err.message || "Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="log-wrapper">
      <div className="log-card">
        <h1 className="log-title">Login</h1>

        <form onSubmit={handleSubmit} className="log-form">
          {/* Email */}
          <div className="log-input">
            <Mail className="log-icon" />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {/* Password */}
          <div className="log-input">
            <Lock className="log-icon" />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button
              type="button"
              className="log-eye"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff /> : <Eye />}
            </button>
          </div>

          {error && <div className="log-error">{error}</div>}

          <div className="log-forgot">
            <button type="button" onClick={onSwitchToForgotPassword}>
              Forgot your password?
            </button>
          </div>

          <button type="submit" disabled={loading} className="log-btn">
            {loading ? "Signing in..." : "Sign in"}
          </button>

          <div className="log-switch">
            <button type="button" onClick={onSwitchToRegister}>
              Create account
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
