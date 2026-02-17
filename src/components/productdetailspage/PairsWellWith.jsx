import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./PairsWellWith.css";

const BASE_URL = "https://www.sevaramjewellers.com/sevaramjwellers/api";
const PLACEHOLDER_IMG = "/no-image.png";

function PairsWellWith({ productId }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const scrollRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!productId) return;

    const fetchRelatedProducts = async () => {
      try {
        setLoading(true);

        const res = await axios.get(
          `${BASE_URL}/products/${productId}/related`
        );

        const relatedProducts = res.data?.data || [];

        const normalized = relatedProducts.map((p) => {
          let imageUrl = PLACEHOLDER_IMG;

          if (Array.isArray(p.images) && p.images.length > 0) {
            const primary = p.images.find((img) => img.is_primary);
            imageUrl = primary?.image_url || p.images[0].image_url;
          }

          return {
            id: p.id,
            name: p.product_name,
            price: `₹${Number(p.base_price).toFixed(2)}`,
            image: imageUrl,
          };
        });

        setProducts(normalized);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchRelatedProducts();
  }, [productId]);

  if (loading || products.length === 0) return null;

  return (
    <section className="pairs-well-with">
      <h3 className="section-title">Related Products</h3>

      <div className="products-carousel" ref={scrollRef}>
        {products.map((product) => (
          <div
            key={product.id}
            className="product-card"
            onClick={() => navigate(`/product/${product.id}`)}
          >
            <img src={product.image} alt={product.name} />

            <div className="product-info">
              <p className="product-price">{product.price}</p>
              <p className="product-title">{product.name}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default PairsWellWith;
