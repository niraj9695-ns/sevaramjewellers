import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { Calendar, User } from "lucide-react";
import "./BlogDetailsPage.css";

// ✅ Correct base paths
const API_BASE = "https://www.sevaramjewellers.com/sevaramjwellers/api";
const FILE_BASE = "https://www.sevaramjewellers.com/sevaramjwellers";

export default function BlogDetailsPage() {

  const { slug } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(`${API_BASE}/blogs/${slug}`)
      .then((res) => {
        setBlog(res.data.data);
      })
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <p className="loading">Loading...</p>;
  if (!blog) return <p className="loading">Blog not found</p>;

  // ✅ Correct image url
  const imageUrl = blog.featured_image
    ? `${FILE_BASE}/${blog.featured_image}`
    : "/placeholder.jpg";

  return (
    <div className="blog-details">

      <img
        src={imageUrl}
        alt={blog.title}
        className="hero-img"
        onError={(e) => {
          e.target.src = "/placeholder.jpg";
        }}
      />

      <h1>{blog.title}</h1>

      <div className="meta">
        <span>
          <User size={16} /> {blog.author}
        </span>

        <span>
          <Calendar size={16} />{" "}
          {new Date(blog.published_at).toDateString()}
        </span>
      </div>

      <div
        className="content"
        dangerouslySetInnerHTML={{ __html: blog.content }}
      />

    </div>
  );
}
