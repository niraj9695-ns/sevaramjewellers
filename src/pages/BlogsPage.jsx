import { useEffect, useState } from "react";
import axios from "axios";
import BlogsGrid from "../components/blogs/BlogsGrid";
import FeaturedBlogs from "../components/blogs/FeaturedBlogs";
import LoadingSkeleton from "../components/blogs/LoadingSkeleton";
import "./BlogsPage.css";


const API = "https://www.sevaramjewellers.com/sevaramjwellers/api";


export default function BlogsPage() {
const [blogs, setBlogs] = useState([]);
const [loading, setLoading] = useState(true);


useEffect(() => {
axios.get(`${API}/blogs`)
.then(res => setBlogs(res.data.data.data))
.finally(() => setLoading(false));
}, []);


return (
<div className="blogs-page">
<h1>Our Blogs</h1>
<FeaturedBlogs />
{loading ? <LoadingSkeleton /> : <BlogsGrid blogs={blogs} />}
</div>
);
}