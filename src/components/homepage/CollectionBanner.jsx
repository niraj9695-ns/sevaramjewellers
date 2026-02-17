import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./CollectionBanner.css";

const BASE_URL = "https://sevaramjewellers.com/sevaramjwellers";
const COLLECTION_SLUG = "Anklet Collections";

export default function CollectionBanner() {
  const navigate = useNavigate();
  const [collection, setCollection] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCollection();
  }, []);

  const fetchCollection = async () => {
    try {
      const res = await axios.get(
        `${BASE_URL}/api/collections/${encodeURIComponent(COLLECTION_SLUG)}`
      );
      setCollection(res.data);
    } catch (error) {
      console.error("Failed to fetch collection", error);
    } finally {
      setLoading(false);
    }
  };

  const handleClick = () => {
    if (!collection?.slug) return;
    navigate(`/collections/${collection.slug}`);
  };

  if (loading || !collection) return null;

  return (
    <section
      id="sj-collection-banner-root"
      onClick={handleClick}
    >
      <img
        src={`${BASE_URL}/${collection.banner_image}`}
        alt={collection.name}
        className="sj-collection-banner-img"
        loading="lazy"
      />
    </section>
  );
}
