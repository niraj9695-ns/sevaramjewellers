import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import "./BlogCard.css";
import placeholderImage from "../../assets/images/placeholder-product.png";

const BASE_DOMAIN = "https://www.sevaramjewellers.com/sevaramjwellers/";

export default function BlogCard({ blog }) {

  // ✅ EXACT SAME STYLE AS PRODUCT IMAGE
  const imageUrl =
    blog?.featured_image
      ? `${BASE_DOMAIN}/${blog.featured_image}`
      : placeholderImage;

  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 250 }}
      className="blog-card"
    >
      <Link to={`/blogs/${blog.slug}`} className="blog-link">

        <img
          src={imageUrl}
          alt={blog.title}
          loading="lazy"
          onError={(e) => {
            e.target.src = "/placeholder.jpg";
          }}
        />

        <div className="card-body">
          <h3>{blog.title}</h3>

          <p>{blog.short_description}</p>

          <span className="read-more">
            Read More <ArrowRight size={16} />
          </span>
        </div>

      </Link>
    </motion.div>
  );
}
