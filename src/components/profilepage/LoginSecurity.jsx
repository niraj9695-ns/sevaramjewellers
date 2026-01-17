import { useState } from "react";
import { ArrowLeft, User, Key, Eye, EyeOff } from "lucide-react";
import { toast } from "react-toastify";
import axios from "axios";
import "./LoginSecurity.css";

const BASE_URL = "https://www.sevaramjewellers.com/api";

export default function LoginSecurity({ onBack }) {
  /* ================= USERNAME ================= */
  const [isEditingName, setIsEditingName] = useState(false);
  const [name, setName] = useState("");
  const [loadingName, setLoadingName] = useState(false);

  /* ================= PASSWORD FLOW ================= */
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [step, setStep] = useState("otp"); // otp | reset
  const [email, setEmail] = useState("");

  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showNewPwd, setShowNewPwd] = useState(false);
  const [showConfirmPwd, setShowConfirmPwd] = useState(false);
  const [loadingPwd, setLoadingPwd] = useState(false);

  const token = localStorage.getItem("token");

  /* ================= UPDATE USERNAME ================= */
  const handleUpdateName = async () => {
    if (!name.trim()) {
      toast.error("Username cannot be empty");
      return;
    }

    try {
      setLoadingName(true);
      await axios.put(
        `${BASE_URL}/profile`,
        { name },
        { headers: { "x-authorization": token } }
      );
      toast.success("Username updated successfully");
      setIsEditingName(false);
    } catch {
      toast.error("Failed to update username");
    } finally {
      setLoadingName(false);
    }
  };

  /* ================= SEND OTP ================= */
  const handleSendOtp = async () => {
    if (!email) {
      toast.error("Enter a valid email");
      return;
    }

    try {
      setLoadingPwd(true);
      await axios.post(`${BASE_URL}/forgot-password`, { email });
      toast.success("OTP sent to email");
      setStep("reset");
    } catch {
      toast.error("Failed to send OTP");
    } finally {
      setLoadingPwd(false);
    }
  };

  /* ================= RESET PASSWORD ================= */
  const handleResetPassword = async () => {
    if (otp.length < 4) {
      toast.error("Invalid OTP");
      return;
    }

    if (newPassword.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    try {
      setLoadingPwd(true);
      await axios.post(`${BASE_URL}/reset-password`, {
        email,
        otp,
        password: newPassword,
        password_confirmation: confirmPassword,
      });
      toast.success("Password updated successfully");
      setShowPasswordForm(false);
      setStep("otp");
      setEmail("");
      setOtp("");
      setNewPassword("");
      setConfirmPassword("");
    } catch {
      toast.error("Password reset failed");
    } finally {
      setLoadingPwd(false);
    }
  };

  /* ================= PASSWORD FORM ================= */
  if (showPasswordForm) {
    return (
      <div className="ls-root">
        <button
          className="ls-back-btn"
          onClick={() => {
            setShowPasswordForm(false);
            setStep("otp");
          }}
        >
          <ArrowLeft size={18} /> Back
        </button>

        <h2 className="ls-title">Reset Password</h2>

        {step === "otp" && (
          <div className="ls-card">
            <div className="ls-text">
              <input
                className="ls-input"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button
                className="ls-save-btn"
                onClick={handleSendOtp}
                disabled={loadingPwd}
              >
                {loadingPwd ? "Sending OTP..." : "Send OTP"}
              </button>
            </div>
          </div>
        )}

        {step === "reset" && (
          <div className="ls-card">
            <div className="ls-text">
              <input
                className="ls-input"
                placeholder="Enter OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
              />

              <div className="ls-password-wrap">
                <input
                  className="ls-input"
                  type={showNewPwd ? "text" : "password"}
                  placeholder="New password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                />
                <button
                  type="button"
                  className="ls-eye"
                  onClick={() => setShowNewPwd(!showNewPwd)}
                >
                  {showNewPwd ? <EyeOff /> : <Eye />}
                </button>
              </div>

              <div className="ls-password-wrap">
                <input
                  className="ls-input"
                  type={showConfirmPwd ? "text" : "password"}
                  placeholder="Confirm password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
                <button
                  type="button"
                  className="ls-eye"
                  onClick={() => setShowConfirmPwd(!showConfirmPwd)}
                >
                  {showConfirmPwd ? <EyeOff /> : <Eye />}
                </button>
              </div>

              <button
                className="ls-save-btn"
                onClick={handleResetPassword}
                disabled={loadingPwd}
              >
                {loadingPwd ? "Resetting..." : "Reset Password"}
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  /* ================= DEFAULT VIEW ================= */
  return (
    <div className="ls-root">
      <button className="ls-back-btn" onClick={onBack}>
        <ArrowLeft size={18} /> Back
      </button>

      <h2 className="ls-title">Login & Security</h2>

      <div className="ls-list">
        {/* USERNAME */}
        <div className="ls-card">
          <div className="ls-content">
            <div className="ls-icon-wrap">
              <User className="ls-icon" />
            </div>

            <div className="ls-text">
              <h3>Username</h3>

              {!isEditingName ? (
                <>
                  <p className="ls-value">Update your display name</p>
                  <button
                    className="ls-link"
                    onClick={() => setIsEditingName(true)}
                  >
                    Change username
                  </button>
                </>
              ) : (
                <>
                  <input
                    className="ls-input"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                  <div className="ls-actions">
                    <button
                      className="ls-save-btn"
                      onClick={handleUpdateName}
                      disabled={loadingName}
                    >
                      {loadingName ? "Saving..." : "Save"}
                    </button>
                    <button
                      className="ls-cancel-btn"
                      onClick={() => setIsEditingName(false)}
                    >
                      Cancel
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* PASSWORD */}
        <div className="ls-card">
          <div className="ls-content">
            <div className="ls-icon-wrap">
              <Key className="ls-icon" />
            </div>

            <div className="ls-text">
              <h3>Password</h3>
              <p className="ls-value">••••••••</p>
              <button
                className="ls-link"
                onClick={() => setShowPasswordForm(true)}
              >
                Change password
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
