import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import "./SuccessAnimation.css";

export default function SuccessAnimation({ message, onComplete }) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      onComplete();
    }, 2000);

    return () => clearTimeout(timer);
  }, [onComplete]);

  if (!isVisible) return null;

  const colors = [
    "#FFD700",
    "#FFA500",
    "#FF6B6B",
    "#4ECDC4",
    "#45B7D1",
    "#F7B731",
  ];

  return (
    <>
      {[...Array(12)].map((_, i) => (
        <div
          key={i}
          className="confetti"
          style={{
            left: `${Math.random() * 100}%`,
            top: "50%",
          }}
        >
          <div
            className="confetti-piece"
            style={{
              backgroundColor: colors[i % colors.length],
              animationDuration: `${1.5 + Math.random() * 0.5}s`,
              animationDelay: `${Math.random() * 0.2}s`,
            }}
          />
        </div>
      ))}

      <div className="success-wrapper">
        <div className="success-toast">
          <div className="check-icon">
            <div className="check-circle">
              <Check size={24} />
            </div>
          </div>

          <div>
            <h3>Great!</h3>
            <p>{message}</p>
          </div>
        </div>
      </div>
    </>
  );
}
