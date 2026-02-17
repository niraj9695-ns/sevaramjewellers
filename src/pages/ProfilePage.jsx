import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import ProfileSidebar from "../components/profilepage/ProfileSidebar";
import MyOrders from "../components/profilepage/MyOrders";
import YourAddresses from "../components/profilepage/YourAddresses";
import LoginSecurity from "../components/profilepage/LoginSecurity";
import CustomerSupport from "../components/profilepage/CustomerSupport";

import "./ProfilePage.css";

const BASE_URL = "https://sevaramjewellers.com/sevaramjwellers/api";

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState(null);

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const navigate = useNavigate();

  /* ================= FETCH PROFILE ================= */
  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/login");
        return;
      }

      try {
        setLoading(true);
        setError(null);

        const res = await axios.get(`${BASE_URL}/profile`, {
          headers: {
            "x-authorization": token,
          },
        });

        setUser(res.data);
      } catch (err) {
        console.error("Profile fetch error:", err);

        if (err.response?.status === 401 || err.response?.status === 403) {
          localStorage.removeItem("token");
          navigate("/login");
        } else {
          setError("Failed to load profile");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [navigate]);

  /* ================= RENDER RIGHT CONTENT ================= */
  const renderContent = () => {
    switch (activeTab) {
      case "orders":
        return <MyOrders onBack={() => setActiveTab(null)} />;
      case "addresses":
        return <YourAddresses onBack={() => setActiveTab(null)} />;
      case "security":
        return <LoginSecurity onBack={() => setActiveTab(null)} />;
      case "support":
        return <CustomerSupport onBack={() => setActiveTab(null)} />;
      default:
        return null;
    }
  };

  /* ================= STATES ================= */
  if (loading) {
    return (
      <div className="pp-root">
        <div className="pp-layout">
          <p>Loading profile...</p>
        </div>
      </div>
    );
  }

  if (error || !user) {
    return (
      <div className="pp-root">
        <div className="pp-layout">
          <p>{error || "Something went wrong"}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="pp-root">
      <div className="pp-layout">
        {/* LEFT MENU */}
        <aside className={`pp-sidebar ${activeTab ? "pp-hide-mobile" : ""}`}>
          <ProfileSidebar
            activeTab={activeTab}
            onTabChange={setActiveTab}
            userName={user.name}
            userEmail={user.email}
          />
        </aside>

        {/* RIGHT CONTENT */}
        {activeTab && (
          <main className="pp-content pp-mobile-full">
            {renderContent()}
          </main>
        )}
      </div>
    </div>
  );
}
