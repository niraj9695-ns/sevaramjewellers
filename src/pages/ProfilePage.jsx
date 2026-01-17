import { useEffect, useState } from "react";
import axios from "axios";

import ProfileSidebar from "../components/profilepage/ProfileSidebar";
import MyOrders from "../components/profilepage/MyOrders";
import YourAddresses from "../components/profilepage/YourAddresses";
import LoginSecurity from "../components/profilepage/LoginSecurity";
import CustomerSupport from "../components/profilepage/CustomerSupport";

import "./ProfilePage.css";

const BASE_URL = "https://www.sevaramjewellers.com/api";

export default function ProfilePage() {
  // null = menu view (mobile)
  const [activeTab, setActiveTab] = useState(null);

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  /* ================= FETCH PROFILE ================= */
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        setError(null);

        const token = localStorage.getItem("token");

        if (!token) {
          throw new Error("User not authenticated");
        }

        const res = await axios.get(`${BASE_URL}/profile`, {
          headers: {
            "x-authorization": token,
          },
        });

        setUser(res.data);
      } catch (err) {
        console.error("Profile fetch error:", err);
        setError("Failed to load profile");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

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
          <main className="pp-content pp-mobile-full">{renderContent()}</main>
        )}
      </div>
    </div>
  );
}
