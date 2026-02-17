import { useState, useEffect } from "react";
import { useSearchParams, useParams } from "react-router-dom";
import axios from "axios";

import FilterSidebar, {
  MobileFilterButton,
} from "../components/productpage/FilterSidebar";

import ProductGrid from "../components/productpage/ProductGrid";
import SortDropdown from "../components/productpage/SortDropdown";
import "./ProductListingPage.css";

const BASE_URL = "https://sevaramjewellers.com/sevaramjwellers/api";
const PLACEHOLDER_IMG = "/no-image.png";

function ProductListingPage() {
  const [searchParams] = useSearchParams();
  const { slug } = useParams();

  const categoryId = searchParams.get("category_id");
  const subCategoryId = searchParams.get("sub_category_id");

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // UI dropdown value
  const [sortValue, setSortValue] = useState("price-asc");

  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // API params
  const [sortBy, setSortBy] = useState("base_price");
  const [sortOrder, setSortOrder] = useState("asc");

  const [filters, setFilters] = useState({
    availability: null,
    priceRange: null,
  });

  const [productCounts, setProductCounts] = useState({
    inStock: 0,
    outOfStock: 0,
  });

  // ✅ Dropdown → API mapping
  const handleSortChange = (value) => {
    console.log("Sort changed:", value);

    setSortValue(value);

    if (value === "price-desc") {
      setSortBy("base_price");
      setSortOrder("desc");
    } else if (value === "price-asc") {
      setSortBy("base_price");
      setSortOrder("asc");
    } else if (value === "name-desc") {
      setSortBy("product_name");
      setSortOrder("desc");
    } else {
      setSortBy("product_name");
      setSortOrder("asc");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [slug, categoryId, subCategoryId, sortBy, sortOrder]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      let res;

      // ✅ COLLECTION
      if (slug) {
        res = await axios.get(
          `${BASE_URL}/collections/${slug}/products`,
          {
            params: {
              sort_by: sortBy,
              sort_order: sortOrder,
            },
          }
        );
      }

      // ✅ CATEGORY
      else if (categoryId && subCategoryId) {
        res = await axios.get(`${BASE_URL}/products`, {
          params: {
            category_id: categoryId,
            sub_category_id: subCategoryId,
            sort_by: sortBy,
            sort_order: sortOrder,
          },
        });
      } else {
        setProducts([]);
        return;
      }

      const rawProducts = slug
        ? res?.data?.products?.data || []
        : res?.data?.data?.data || [];

      const normalizedProducts = rawProducts.map((p) => {
        let imageUrl = PLACEHOLDER_IMG;

        if (Array.isArray(p.images) && p.images.length > 0) {
          const primary = p.images.find((img) => img.is_primary);
          imageUrl = primary?.image_url || p.images[0].image_url;
        }

        return {
          id: p.id,
          name: p.product_name,
          price: Number(p.base_price || 0),
          image_url: imageUrl,
          availability:
            p.stock_quantity > 0 ? "in_stock" : "out_of_stock",
        };
      });

      setProducts(normalizedProducts);

      setProductCounts({
        inStock: normalizedProducts.filter(
          (p) => p.availability === "in_stock"
        ).length,
        outOfStock: normalizedProducts.filter(
          (p) => p.availability === "out_of_stock"
        ).length,
      });
    } catch (error) {
      console.error("Error fetching products:", error);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading-container">Loading products...</div>;
  }

  return (
   <div className="product-listing-page">
  <div className="page-container">

    {/* Toolbar Row */}
<div className="main-content">

  {/* Mobile Toolbar */}
  <div className="plp-toolbar">
    <MobileFilterButton
      onClick={() => setMobileFilterOpen(true)}
    />

    <SortDropdown
      value={sortValue}
      onChange={handleSortChange}
    />
  </div>

  {/* Desktop Sort */}
  <div className="products-header desktop-only">
    <SortDropdown
      value={sortValue}
      onChange={handleSortChange}
    />
  </div>

  <ProductGrid products={products} />

</div>


    {/* Sidebar Drawer (outside toolbar) */}
    <FilterSidebar
      filters={filters}
      onFilterChange={setFilters}
      productCounts={productCounts}
      mobileOpen={mobileFilterOpen}
      setMobileOpen={setMobileFilterOpen}
    />

    {/* Products */}
    {/* <div className="main-content">
      <ProductGrid products={products} />
    </div> */}

  </div>
</div>

  );
}

export default ProductListingPage;
