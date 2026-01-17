import { useState } from "react";
import { useNavigate } from "react-router-dom";

import LoginForm from "../components/auth/LoginForm";
import RegisterForm from "../components/auth/RegisterForm";
import ForgotPasswordForm from "../components/auth/ForgotPasswordForm";
import ResetPasswordForm from "../components/auth/ResetPasswordForm";

import "./AuthPage.css";

export default function AuthPage() {
  const [currentView, setCurrentView] = useState("login");
  const [resetEmail, setResetEmail] = useState("");
  const navigate = useNavigate();

  /* ✅ called after successful login */
  const handleLoginSuccess = () => {
    navigate("/"); // or "/productcatlog" if you want
  };

  const handleOtpSent = (email) => {
    setResetEmail(email);
    setCurrentView("reset-password");
  };

  return (
    <div className="auth-page">
      {currentView === "login" && (
        <LoginForm
          onSwitchToRegister={() => setCurrentView("register")}
          onSwitchToForgotPassword={() => setCurrentView("forgot-password")}
          onLoginSuccess={handleLoginSuccess} // ✅ now always a function
        />
      )}

      {currentView === "register" && (
        <RegisterForm onSwitchToLogin={() => setCurrentView("login")} />
      )}

      {currentView === "forgot-password" && (
        <ForgotPasswordForm
          onSwitchToLogin={() => setCurrentView("login")}
          onOtpSent={handleOtpSent}
        />
      )}

      {currentView === "reset-password" && (
        <ResetPasswordForm
          email={resetEmail}
          onSwitchToLogin={() => setCurrentView("login")}
        />
      )}
    </div>
  );
}
