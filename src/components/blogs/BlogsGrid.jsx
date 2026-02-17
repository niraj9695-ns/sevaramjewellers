import BlogCard from "./BlogCard";


export default function BlogsGrid({ blogs }) {
return (
<div className="blogs-grid">
{blogs.map(blog => (
<BlogCard key={blog.id} blog={blog} />
))}
</div>
);
}