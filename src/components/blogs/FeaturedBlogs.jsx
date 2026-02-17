import { useEffect, useState } from "react";
import axios from "axios";
import BlogCard from "./BlogCard";


const API = "https://www.sevaramjewellers.com/sevaramjwellers/api";


export default function FeaturedBlogs() {
const [blogs, setBlogs] = useState([]);


useEffect(() => {
axios.get(`${API}/blogs/featured`)
.then(res => setBlogs(res.data.data));
}, []);


if (!blogs.length) return null;


return (
<section>
<h2 className="section-title">Featured Blogs</h2>
<div className="blogs-grid">
{blogs.map(blog => (
<BlogCard key={blog.id} blog={blog} />
))}
</div>
</section>
);
}