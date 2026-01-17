import { useNavigate } from "react-router-dom";
import { ShoppingBag, MapPin, Lock, MessageCircle, LogOut } from "lucide-react";
import "./ProfileSidebar.css";

export default function ProfileSidebar({
  activeTab,
  onTabChange,
  userName,
  userEmail,
}) {
  const navigate = useNavigate();

  const menuItems = [
    { id: "orders", label: "My orders", icon: ShoppingBag },
    { id: "addresses", label: "Your addresses", icon: MapPin },
    { id: "security", label: "Login & security", icon: Lock },
    { id: "support", label: "Customer support", icon: MessageCircle },
  ];

  /* ================= LOGOUT ================= */
  const handleLogout = () => {
    // Clear auth-related data
    localStorage.removeItem("token");
    localStorage.removeItem("user"); // optional (if you store user info)

    // Redirect to login
    navigate("/login", { replace: true });
  };

  return (
    <div className="profile-sidebar">
      <div className="profile-header">
        <h1>Your Account</h1>
        <p>{userName}</p>
        {userEmail && <p className="profile-email">{userEmail}</p>}
      </div>

      <nav className="profile-nav">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`nav-item ${isActive ? "active" : ""}`}
            >
              <Icon className="nav-icon" />
              <span>{item.label}</span>
            </button>
          );
        })}

        {/* Logout */}
        <button className="nav-item logout" onClick={handleLogout}>
          <LogOut className="nav-icon" />
          <span>Log out</span>
        </button>
      </nav>
    </div>
  );
}
