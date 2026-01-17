import { Check, Tag } from "lucide-react";
import "./SavingsSection.css";

function SavingsSection() {
  const offers = [
    {
      id: 1,
      title: "5% Extra off",
      description: "on Prepaid",
      autoApply: true,
    },
    {
      id: 2,
      title: "₹50 off",
      description: "on purchase of ₹500",
      autoApply: true,
    },
    {
      id: 3,
      title: "₹100 off",
      description: "on purchase of ₹2000",
      autoApply: true,
    },
    {
      id: 4,
      title: "₹500 Off",
      description: "On Purchase Of ₹5000",
      autoApply: true,
    },
  ];

  return (
    <div className="savings-section">
      <h3>Don't miss additional savings</h3>
      <div className="offers-list">
        {offers.map((offer) => (
          <div key={offer.id} className="offer-item">
            <div className="offer-content">
              {offer.id === 1 ? (
                <Check size={18} className="offer-icon check" />
              ) : (
                <Tag size={18} className="offer-icon tag" />
              )}
              <div className="offer-text">
                <strong>{offer.title}</strong>
                <span>{offer.description}</span>
              </div>
            </div>
            <span className="auto-apply">Auto Apply</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SavingsSection;
