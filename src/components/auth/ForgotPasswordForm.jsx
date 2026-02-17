import { useState } from "react";
import { Mail, Send } from "lucide-react";
import "./ForgotPasswordForm.css";

export default function ForgotPasswordForm({ onSwitchToLogin, onOtpSent }) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Invalid email address");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(
        "https://sevaramjewellers.com/sevaramjwellers/api/forgot-password",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({ email }),
        }
      );

      const text = await res.text();
      const data = JSON.parse(text);

      if (!res.ok) {
        throw new Error(data.message || "Failed to send OTP");
      }

      // ✅ backend OTP sent successfully
      onOtpSent(email);
    } catch (err) {
      console.error(err);
      setError(err.message || "Server error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fp-wrapper">
      <div className="fp-card">
        <h1 className="fp-title">Forgot Password</h1>
        <p className="fp-subtitle">Enter your email to receive an OTP</p>

        <form onSubmit={handleSubmit} className="fp-form">
          {/* Email */}
          <div className="fp-field">
            <div className={`fp-input ${error ? "fp-error" : ""}`}>
              <Mail className="fp-icon" />
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            {error && <span className="fp-error-text">{error}</span>}
          </div>

          <button type="submit" disabled={loading} className="fp-btn">
            <Send className="fp-btn-icon" />
            {loading ? "Sending OTP..." : "Send OTP"}
          </button>

          <div className="fp-back">
            <button type="button" onClick={onSwitchToLogin}>
              Back to Login
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
