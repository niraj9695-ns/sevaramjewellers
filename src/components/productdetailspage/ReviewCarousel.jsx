import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { useState } from "react";
import "./ReviewCarousel.css";

function ReviewCarousel() {
  const reviews = [
    { id: 1, name: "Salman K.", rating: 5, comment: "Best" },
    { id: 2, name: "Priya S.", rating: 5, comment: "Excellent quality!" },
    { id: 3, name: "Amit P.", rating: 5, comment: "Loved it!" },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
  };

  const currentReview = reviews[currentIndex];

  return (
    <div className="review-carousel">
      <button className="nav-button left" onClick={goToPrevious}>
        <ChevronLeft size={20} />
      </button>
      <div className="review-content">
        <div className="review-header">
          <strong>{currentReview.name}</strong>
          <div className="stars">
            {[...Array(currentReview.rating)].map((_, i) => (
              <Star key={i} size={16} fill="#fbbf24" color="#fbbf24" />
            ))}
          </div>
        </div>
        <p>"{currentReview.comment}"</p>
      </div>
      <button className="nav-button right" onClick={goToNext}>
        <ChevronRight size={20} />
      </button>
    </div>
  );
}

export default ReviewCarousel;
