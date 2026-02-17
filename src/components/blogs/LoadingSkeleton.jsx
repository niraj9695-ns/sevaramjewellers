import "./LoadingSkeleton.css";


export default function LoadingSkeleton() {
return (
<div className="skeleton-grid">
{Array.from({ length: 6 }).map((_, i) => (
<div key={i} className="skeleton-card" />
))}
</div>
);
}