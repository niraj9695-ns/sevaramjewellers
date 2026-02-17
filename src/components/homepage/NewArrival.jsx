import { useEffect, useState } from "react";
import "./NewArrival.css";

const API_URL =
  "https://www.sevaramjewellers.com/sevaramjwellers/api/collections/New Arrival/products";

const IMAGE_BASE =
  "https://www.sevaramjewellers.com/sevaramjwellers/"; // ✅ CORRECT BASE

export default function NewArrival() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products?.data || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("API Error:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="loading-text">Loading...</p>;

  return (
    <section className="newarrival-section">
      <h2 className="section-title">Modern Silver Bracelets & Anklets</h2>

      <div className="product-grid">
        {products.map((item) => {
          const firstImage =
            IMAGE_BASE + item.images?.[0]?.image_path;
          const secondImage =
            IMAGE_BASE + item.images?.[1]?.image_path;

          return (
            <div className="product-item" key={item.id}>
              {/* IMAGE */}
              <div className="image-box">
                {item.images?.[0]?.image_path && (
                  <img
                    src={firstImage}
                    alt={item.product_name}
                    className="product-img first"
                  />
                )}

                {item.images?.[1]?.image_path && (
                  <img
                    src={secondImage}
                    alt="hover"
                    className="product-img second"
                  />
                )}
              </div>

              {/* TEXT */}
              <div className="product-text">
                <p className="price">
                  ₹{Number(item.base_price).toLocaleString()}
                </p>

                <p className="name">{item.product_name}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="viewall-wrapper">
        <button className="viewall-btn">View all</button>
      </div>
    </section>
  );
}
