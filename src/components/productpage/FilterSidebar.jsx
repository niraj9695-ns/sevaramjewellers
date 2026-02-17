import { useState, useEffect, useRef } from "react";

import { ChevronDown, ChevronUp, X } from "lucide-react";
import "./FilterSidebar.css";

/* ============================
   MOBILE FILTER BUTTON
============================ */
export function MobileFilterButton({ onClick }) {
  return (
    <button className="mobile-filter-btn" onClick={onClick}>
      Filter
    </button>
  );
}

/* ============================
   SIDEBAR
============================ */
function FilterSidebar({
  filters,
  onFilterChange,
  productCounts,
  mobileOpen,
  setMobileOpen,
}) {
  const [expanded, setExpanded] = useState({
    availability: true,
    price: false,
  });

  const toggle = (key) => {
    setExpanded((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const hasFilters = filters.availability || filters.priceRange;

  const touchStartX = useRef(0);

useEffect(() => {
  if (mobileOpen) {
    document.body.style.overflow = "hidden";
  } else {
    document.body.style.overflow = "";
  }

  return () => {
    document.body.style.overflow = "";
  };
}, [mobileOpen]);

  return (
    <>
      {/* Overlay */}
      {mobileOpen && (
        <div
          className="filter-overlay"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar Drawer */}
     <aside
  className={`plp-filter ${mobileOpen ? "open" : ""}`}
  onTouchStart={(e) => {
    touchStartX.current = e.touches[0].clientX;
  }}
  onTouchEnd={(e) => {
    const diff =
      e.changedTouches[0].clientX - touchStartX.current;

    if (diff < -80) {
      setMobileOpen(false);
    }
  }}
>

        {/* Header */}
        <div className="plp-filter-header">
          <h2>Filter</h2>

          <div className="filter-header-actions">
            {hasFilters && (
              <button
                className="plp-filter-clear"
                onClick={() => {
                  onFilterChange({
                    availability: null,
                    priceRange: null,
                  });
                }}
              >
                Remove all
              </button>
            )}

            <button
              className="filter-close-btn"
              onClick={() => setMobileOpen(false)}
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Active Pills */}
        {hasFilters && (
          <div className="plp-filter-active">
            {filters.availability && (
              <div className="plp-filter-pill">
                <span>
                  Availability:{" "}
                  {filters.availability === "in_stock"
                    ? "In stock"
                    : "Out of stock"}
                </span>
                <button
                  onClick={() =>
                    onFilterChange({
                      ...filters,
                      availability: null,
                    })
                  }
                >
                  <X size={14} />
                </button>
              </div>
            )}

            {filters.priceRange && (
              <div className="plp-filter-pill">
                <span>
                  ₹{filters.priceRange.min} – ₹
                  {filters.priceRange.max}
                </span>
                <button
                  onClick={() =>
                    onFilterChange({
                      ...filters,
                      priceRange: null,
                    })
                  }
                >
                  <X size={14} />
                </button>
              </div>
            )}
          </div>
        )}

        {/* Availability */}
        <div className="plp-filter-section">
          <button
            className="plp-filter-section-header"
            onClick={() => toggle("availability")}
          >
            <span>
              Availability (
              {productCounts.inStock +
                productCounts.outOfStock}
              )
            </span>
            {expanded.availability ? <ChevronUp /> : <ChevronDown />}
          </button>

          {expanded.availability && (
            <div className="plp-filter-section-content">
              <label className="plp-filter-checkbox">
                <input
                  type="checkbox"
                  checked={
                    filters.availability === "in_stock"
                  }
                  onChange={(e) =>
                    onFilterChange({
                      ...filters,
                      availability: e.target.checked
                        ? "in_stock"
                        : null,
                    })
                  }
                />
                In stock ({productCounts.inStock})
              </label>

              <label className="plp-filter-checkbox">
                <input
                  type="checkbox"
                  checked={
                    filters.availability === "out_of_stock"
                  }
                  onChange={(e) =>
                    onFilterChange({
                      ...filters,
                      availability: e.target.checked
                        ? "out_of_stock"
                        : null,
                    })
                  }
                />
                Out of stock ({productCounts.outOfStock})
              </label>
            </div>
          )}
        </div>

        {/* Price */}
        <div className="plp-filter-section">
          <button
            className="plp-filter-section-header"
            onClick={() => toggle("price")}
          >
            <span>Price</span>
            {expanded.price ? <ChevronUp /> : <ChevronDown />}
          </button>

          {expanded.price && (
            <div className="plp-filter-section-content">
              <label className="plp-filter-checkbox">
                <input
                  type="checkbox"
                  onChange={(e) =>
                    onFilterChange({
                      ...filters,
                      priceRange: e.target.checked
                        ? { min: 0, max: 500 }
                        : null,
                    })
                  }
                />
                ₹0 – ₹500
              </label>

              <label className="plp-filter-checkbox">
                <input
                  type="checkbox"
                  onChange={(e) =>
                    onFilterChange({
                      ...filters,
                      priceRange: e.target.checked
                        ? { min: 500, max: 1000 }
                        : null,
                    })
                  }
                />
                ₹500 – ₹1000
              </label>
            </div>
          )}
        </div>
        <div className="filter-apply-wrapper">
  <button
    className="filter-apply-btn"
    onClick={() => setMobileOpen(false)}
  >
    Apply Filters
  </button>
</div>

      </aside>
    </>
  );
}

export default FilterSidebar;
