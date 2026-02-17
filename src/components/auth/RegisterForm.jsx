import { useState } from "react";
import {
  User,
  Phone,
  Mail,
  Lock,
  Eye,
  EyeOff,
  CheckCircle,
} from "lucide-react";
import "./RegisterForm.css";

export default function RegisterForm({ onSwitchToLogin }) {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  /* ================= VALIDATION ================= */
  const validate = () => {
    const e = {};

    if (formData.name.trim().length < 2)
      e.name = "Name must be at least 2 characters";

    if (!/^\d{10}$/.test(formData.phone)) e.phone = "Phone must be 10 digits";

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      e.email = "Invalid email address";

    if (formData.password.length < 6)
      e.password = "Password must be at least 6 characters";

    if (formData.password !== formData.confirmPassword)
      e.confirmPassword = "Passwords do not match";

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  /* ================= SUBMIT ================= */
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setErrors({});

    try {
      const res = await fetch("https://sevaramjewellers.com/sevaramjwellers/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password,
          password_confirmation: formData.confirmPassword,
        }),
      });

      const text = await res.text();
      const data = JSON.parse(text);

      if (!res.ok) {
        if (data.errors) {
          setErrors(data.errors);
          return;
        }
        throw new Error(data.message || "Registration failed");
      }

      setSuccess(true);
      setTimeout(onSwitchToLogin, 2000);
    } catch (err) {
      console.error(err);
      setErrors({ api: err.message });
    } finally {
      setLoading(false);
    }
  };

  /* ================= INPUT CHANGE ================= */
  const handleChange = (k, v) => {
    setFormData({ ...formData, [k]: v });
    if (errors[k]) setErrors({ ...errors, [k]: "" });
  };

  /* ================= SUCCESS SCREEN ================= */
  if (success) {
    return (
      <div className="reg-wrapper">
        <div className="reg-card reg-success">
          <CheckCircle className="reg-success-icon" />
          <h2>Registration Successful</h2>
          <p>Redirecting to login…</p>
        </div>
      </div>
    );
  }

  /* ================= FORM ================= */
  return (
    <div className="reg-wrapper">
      <div className="reg-card">
        <h1 className="reg-title">Create Account</h1>

        <form onSubmit={handleSubmit} className="reg-form">
          {/* Name */}
          <div className="reg-field">
            <div className={`reg-input ${errors.name ? "reg-error" : ""}`}>
              <User className="reg-icon" />
              <input
                placeholder="Full Name"
                value={formData.name}
                onChange={(e) => handleChange("name", e.target.value)}
              />
            </div>
            {errors.name && (
              <span className="reg-error-text">{errors.name}</span>
            )}
          </div>

          {/* Phone (UI only – backend optional) */}
          <div className="reg-field">
            <div className={`reg-input ${errors.phone ? "reg-error" : ""}`}>
              <Phone className="reg-icon" />
              <input
                placeholder="Phone Number"
                value={formData.phone}
                onChange={(e) => handleChange("phone", e.target.value)}
              />
            </div>
            {errors.phone && (
              <span className="reg-error-text">{errors.phone}</span>
            )}
          </div>

          {/* Email */}
          <div className="reg-field">
            <div className={`reg-input ${errors.email ? "reg-error" : ""}`}>
              <Mail className="reg-icon" />
              <input
                placeholder="Email"
                value={formData.email}
                onChange={(e) => handleChange("email", e.target.value)}
              />
            </div>
            {errors.email && (
              <span className="reg-error-text">{errors.email}</span>
            )}
          </div>

          {/* Password */}
          <div className="reg-field">
            <div className={`reg-input ${errors.password ? "reg-error" : ""}`}>
              <Lock className="reg-icon" />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={formData.password}
                onChange={(e) => handleChange("password", e.target.value)}
              />
              <button
                type="button"
                className="reg-eye"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff /> : <Eye />}
              </button>
            </div>
            {errors.password && (
              <span className="reg-error-text">{errors.password}</span>
            )}
          </div>

          {/* Confirm Password */}
          <div className="reg-field">
            <div
              className={`reg-input ${
                errors.confirmPassword ? "reg-error" : ""
              }`}
            >
              <Lock className="reg-icon" />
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
                className="reg-eye"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? <EyeOff /> : <Eye />}
              </button>
            </div>
            {errors.confirmPassword && (
              <span className="reg-error-text">{errors.confirmPassword}</span>
            )}
          </div>

          {errors.api && <div className="reg-error-text">{errors.api}</div>}

          <button className="reg-btn" disabled={loading}>
            {loading ? "Creating Account..." : "Create Account"}
          </button>

          <div className="reg-switch">
            <button type="button" onClick={onSwitchToLogin}>
              Already have an account? Sign in
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
