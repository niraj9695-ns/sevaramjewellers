import { useState, useMemo } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "./ProductGallery.css";

const PLACEHOLDER_IMG = "/no-image.png";

function ProductGallery({ images = [] }) {
  const galleryImages = useMemo(() => {
    if (!Array.isArray(images) || images.length === 0) {
      return [PLACEHOLDER_IMG];
    }

    const sorted = [...images].sort((a, b) => b.is_primary - a.is_primary);

    return sorted.map((img) => img.image_url);
  }, [images]);

  const [selectedImage, setSelectedImage] = useState(0);

  const handlePrevious = () => {
    setSelectedImage((prev) =>
      prev === 0 ? galleryImages.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setSelectedImage((prev) =>
      prev === galleryImages.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <div className="product-gallery">
      <div className="main-image-container">
        <img
          src={galleryImages[selectedImage]}
          alt="Product"
          className="main-image"
        />
      </div>

      {galleryImages.length > 1 && (
        <div className="thumbnails-container">
          <button className="thumbnail-nav prev" onClick={handlePrevious}>
            <ChevronLeft size={20} />
          </button>

          <div className="thumbnails">
            {galleryImages.map((image, index) => (
              <button
                key={index}
                className={`thumbnail ${
                  selectedImage === index ? "active" : ""
                }`}
                onClick={() => setSelectedImage(index)}
              >
                <img src={image} alt={`Product ${index + 1}`} />
              </button>
            ))}
          </div>

          <button className="thumbnail-nav next" onClick={handleNext}>
            <ChevronRight size={20} />
          </button>
        </div>
      )}
    </div>
  );
}

export default ProductGallery;
