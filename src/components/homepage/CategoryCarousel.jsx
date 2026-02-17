import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./CategoryCarousel.css";

const SUB_CATEGORY_API =
  "https://sevaramjewellers.com/sevaramjwellers/api/admin/sub-categories";

function CategoryCarousel() {
  const [categories, setCategories] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchSubCategories = async () => {
      try {
        const res = await axios.get(SUB_CATEGORY_API);
        if (res.data?.status) {
          setCategories(res.data.data || []);
        }
      } catch (err) {
        console.error("Failed to fetch sub categories", err);
      }
    };

    fetchSubCategories();
  }, []);

  if (!categories.length) return null;

  const rollingCategories = [...categories, ...categories];

  const handleCategoryClick = (category) => {
    navigate(
      `/productcatlog?category_id=${category.category_id}&sub_category_id=${category.id}`
    );
  };

  return (
    <section className="category-carousel">
      <div className="carousel-container">
        <div className="carousel-track">
          {rollingCategories.map((category, index) => (
            <div
              key={`${category.id}-${index}`}
              className="category-card"
              onClick={() => handleCategoryClick(category)}
            >
              <div className="category-image">
                <img
                  src={category.image_url}
                  alt={category.name}
                  loading="lazy"
                />
              </div>
              <h3 className="category-name">{category.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CategoryCarousel;
