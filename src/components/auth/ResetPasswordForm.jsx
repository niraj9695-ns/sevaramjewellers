import { useState } from "react";
import { Mail, Key, Lock, Eye, EyeOff, CheckCircle } from "lucide-react";
import "./ResetPasswordForm.css";

export default function ResetPasswordForm({ email, onSwitchToLogin }) {
  const [formData, setFormData] = useState({
    otp: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const validate = () => {
    const e = {};

    if (!formData.otp || formData.otp.length < 4) {
      e.otp = "Invalid OTP";
    }

    if (formData.newPassword.length < 6) {
      e.newPassword = "Password must be at least 6 characters";
    }

    if (formData.newPassword !== formData.confirmPassword) {
      e.confirmPassword = "Passwords do not match";
    }

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setErrors({});

    try {
      const res = await fetch(
        "https://sevaramjewellers.com/sevaramjwellers/api/reset-password",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            email,
            otp: formData.otp,
            password: formData.newPassword,
            password_confirmation: formData.confirmPassword,
          }),
        }
      );

      const text = await res.text();
      const data = JSON.parse(text);

      if (!res.ok) {
        throw new Error(data.message || "Password reset failed");
      }

      setSuccess(true);
      setTimeout(onSwitchToLogin, 2000);
    } catch (err) {
      console.error(err);
      setErrors({ api: err.message || "Server error" });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (k, v) => {
    setFormData({ ...formData, [k]: v });
    if (errors[k]) setErrors({ ...errors, [k]: "" });
  };

  /* ===== SUCCESS SCREEN ===== */
  if (success) {
    return (
      <div className="rp-wrapper">
        <div className="rp-card rp-success">
          <CheckCircle className="rp-success-icon" />
          <h2>Password Reset Successful!</h2>
          <p>Redirecting to login...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="rp-wrapper">
      <div className="rp-card">
        <h1 className="rp-title">Reset Password</h1>
        <p className="rp-subtitle">Enter OTP and new password</p>

        <form onSubmit={handleSubmit} className="rp-form">
          {/* Email (readonly) */}
          <div className="rp-input rp-readonly">
            <Mail className="rp-icon" />
            <input type="email" value={email} readOnly />
          </div>

          {/* OTP */}
          <div className="rp-field">
            <div className={`rp-input ${errors.otp ? "rp-error" : ""}`}>
              <Key className="rp-icon" />
              <input
                type="text"
                placeholder="Enter OTP"
                value={formData.otp}
                maxLength={6}
                onChange={(e) => handleChange("otp", e.target.value)}
              />
            </div>
            {errors.otp && <span className="rp-error-text">{errors.otp}</span>}
          </div>

          {/* New Password */}
          <div className="rp-field">
            <div className={`rp-input ${errors.newPassword ? "rp-error" : ""}`}>
              <Lock className="rp-icon" />
              <input
                type={showNewPassword ? "text" : "password"}
                placeholder="New Password"
                value={formData.newPassword}
                onChange={(e) => handleChange("newPassword", e.target.value)}
              />
              <button
                type="button"
                className="rp-eye"
                onClick={() => setShowNewPassword(!showNewPassword)}
              >
                {showNewPassword ? <EyeOff /> : <Eye />}
              </button>
            </div>
            {errors.newPassword && (
              <span className="rp-error-text">{errors.newPassword}</span>
            )}
          </div>

          {/* Confirm Password */}
          <div className="rp-field">
            <div
              className={`rp-input ${errors.confirmPassword ? "rp-error" : ""}`}
            >
              <Lock className="rp-icon" />
              <input
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Confirm Password"
                value={formData.confirmPassword}
                onChange={(e) =>
                  handleChange("confirmPassword", e.target.value)
                }
              />
              <button
                type="button"
                className="rp-eye"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? <EyeOff /> : <Eye />}
              </button>
            </div>
            {errors.confirmPassword && (
              <span className="rp-error-text">{errors.confirmPassword}</span>
            )}
          </div>

          {errors.api && <div className="rp-error-text">{errors.api}</div>}

          <button className="rp-btn" disabled={loading}>
            {loading ? "Resetting Password..." : "Reset Password"}
          </button>

          <div className="rp-back">
            <button type="button" onClick={onSwitchToLogin}>
              Back to Login
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
