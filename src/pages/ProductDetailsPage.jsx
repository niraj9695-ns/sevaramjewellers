import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

import ProductGallery from "../components/productdetailspage/ProductGallery";
import ProductInfo from "../components/productdetailspage/ProductInfo";
import ProductDetailsSkeleton from "../components/skeletons/ProductDetailsSkeleton";
import "./ProductDetailsPage.css";

const BASE_URL = "https://sevaramjewellers.com/sevaramjwellers/api";

function ProductDetailsPage() {
  const { productId } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProductDetails = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`${BASE_URL}/products/${productId}`);
        setProduct(res.data.data);
      } catch (err) {
        console.error("Failed to fetch product details", err);
        setError("Product not found");
      } finally {
        setLoading(false);
      }
    };

    fetchProductDetails();
  }, [productId]);

  if (loading) {
    return <ProductDetailsSkeleton />;
  }

  if (error || !product) {
    return <div className="error-container">{error}</div>;
  }

  return (
    <div className="product-details-page">
      <div className="container">
        <div className="gallery-section">
          <ProductGallery images={product.images} />
        </div>

        <div className="info-section">
          <ProductInfo product={product} />
        </div>
      </div>
    </div>
  );
}

export default ProductDetailsPage;
