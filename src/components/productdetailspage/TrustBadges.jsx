import { Shield, Award, Users, Sparkles, Package } from "lucide-react";
import "./TrustBadges.css";

function TrustBadges() {
  const badges = [
    { id: 1, icon: Users, label: "Silver" },
    { id: 2, icon: Award, label: "Authentication Certified" },
    { id: 3, icon: Shield, label: "6-Month Warranty" },
    { id: 4, icon: Sparkles, label: "Good Quality Silver" },
    { id: 5, icon: Package, label: "Over 5000+ Designs" },
  ];

  return (
    <div className="trust-badges">
      {badges.map((badge) => {
        const Icon = badge.icon;
        return (
          <div key={badge.id} className="badge-item">
            <div className="badge-icon">
              <Icon size={24} />
            </div>
            <span>{badge.label}</span>
          </div>
        );
      })}
    </div>
  );
}

export default TrustBadges;
