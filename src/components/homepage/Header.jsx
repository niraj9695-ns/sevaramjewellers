// import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { User, ShoppingCart, ChevronDown, Heart } from "lucide-react";
import axios from "axios";
import { useState, useRef, useEffect } from "react";
import { useCart } from "../../context/CartContext";

import TopBar from "./TopBar";
import "./TopBar.css";
import "./Header.css";
import logoImg from "../../images/severamlogo.png";

const BASE_URL = "https://sevaramjewellers.com/sevaramjwellers/api";

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [categories, setCategories] = useState([]);
  const [expandedCategory, setExpandedCategory] = useState(null);
  const [subCategories, setSubCategories] = useState({});
  const [loadingId, setLoadingId] = useState(null);
  const [isShopOpen, setIsShopOpen] = useState(false);
  const { cartCount } = useCart();

  const [cmsPages, setCmsPages] = useState([]);
const [isInfoOpen, setIsInfoOpen] = useState(false);


  const navigate = useNavigate();

  const shopDropdownRef = useRef(null);
const infoDropdownRef = useRef(null);


  useEffect(() => {
  function handleClickOutside(event) {
    if (
      shopDropdownRef.current &&
      !shopDropdownRef.current.contains(event.target)
    ) {
      setIsShopOpen(false);
    }

    if (
      infoDropdownRef.current &&
      !infoDropdownRef.current.contains(event.target)
    ) {
      setIsInfoOpen(false);
    }
  }

  document.addEventListener("mousedown", handleClickOutside);
  return () => {
    document.removeEventListener("mousedown", handleClickOutside);
  };
}, []);


  /* ================= AUTH CHECK ================= */
  const isLoggedIn = !!localStorage.getItem("token"); // 👈 adjust key if needed

  /* ================= FETCH CATEGORIES ================= */
  useEffect(() => {
    axios
      .get(`${BASE_URL}/active-categories`)
      .then((res) => {
        setCategories(Array.isArray(res?.data?.data) ? res.data.data : []);
      })
      .catch(() => setCategories([]));
  }, []);

  /* ================= CATEGORY CLICK ================= */
  const handleCategoryClick = async (cat) => {
    if (expandedCategory === cat.id) {
      setExpandedCategory(null);
      return;
    }

    setExpandedCategory(cat.id);

    if (subCategories[cat.id]) return;

    setLoadingId(cat.id);
    try {
      const res = await axios.get(
        `${BASE_URL}/categories/${cat.id}/sub-categories`
      );

      setSubCategories((prev) => ({
        ...prev,
        [cat.id]: Array.isArray(res?.data?.data) ? res.data.data : [],
      }));
    } catch {
      setSubCategories((prev) => ({ ...prev, [cat.id]: [] }));
    } finally {
      setLoadingId(null);
    }
  };

useEffect(() => {
  axios
    .get(`${BASE_URL}/admin/cms-pages`)
    .then((res) => {
      setCmsPages(Array.isArray(res?.data) ? res.data : []);
    })
    .catch(() => setCmsPages([]));
}, []);

const handleCmsClick = (page) => {
  navigate(`/cms/${page.id}`);
  setIsInfoOpen(false);
  setIsMenuOpen(false);
};


  /* ================= NAV HANDLERS ================= */
  const handleProfileClick = () => {
    if (isLoggedIn) {
      navigate("/profile"); // ✅ logged in
    } else {
      navigate("/login"); // ❌ not logged in
    }
  };

  /* ================= cart HANDLERS ================= */
  const handleCartClick = () => {
    if (isLoggedIn) {
      navigate("/cart");
    } else {
      navigate("/login");
    }
  };

  /* ================= WISHList HANDLER ================= */
  const handleWishlistClick = () => {
    if (isLoggedIn) {
      navigate("/wishlist");
    } else {
      navigate("/login");
    }
  };

  const handleSubCategoryClick = (cat, sub) => {
    navigate(`/productcatlog?category_id=${cat.id}&sub_category_id=${sub.id}`);
    setIsMenuOpen(false);
    setExpandedCategory(null);
  };

  return (
    <>
      <TopBar />

      <header className="header">
        <div className="header-container">
          {/* Mobile Menu Toggle */}
          <button
            className="menu-toggle"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          {/* Logo */}
          <div className="logo" onClick={() => navigate("/")}>
            <img src={logoImg} alt="Sevaram Jewellers" />
            <div className="logo-text">
              <span className="logo-name">SP JEWELLERS </span>
              <span className="logo-tagline">ESTD 1949</span>
            </div>
          </div>

          {/* Navigation */}
          <nav className={`nav ${isMenuOpen ? "open" : ""}`}>
            <Link to="/" className="nav-link">
              Home
            </Link>

            {/* Shop By Category */}
            <div
              ref={shopDropdownRef}
              className={`dropdown shop-dropdown ${isShopOpen ? "open" : ""}`}
            >
              <span
                className="nav-link dropdown-link"
                onClick={() => setIsShopOpen((prev) => !prev)}
              >
                Shop By Category <ChevronDown size={16} />
              </span>

              <div className="dropdown-menu-custom">
                {categories.map((cat) => (
                  <div key={cat.id} className="category-block">
                    <div
                      className="category-item"
                      onClick={() => handleCategoryClick(cat)}
                    >
                      <span>{cat.name}</span>
                      <ChevronDown
                        size={14}
                        className={`category-chevron ${
                          expandedCategory === cat.id ? "open" : ""
                        }`}
                      />
                    </div>

                    {expandedCategory === cat.id && (
                      <div className="subcategory-list">
                        {loadingId === cat.id && (
                          <div className="subcategory-muted">Loading...</div>
                        )}

                        {!loadingId && subCategories[cat.id]?.length === 0 && (
                          <div className="subcategory-muted">
                            No sub-categories
                          </div>
                        )}

                        {subCategories[cat.id]?.map((sub) => (
                          <div
                            key={sub.id}
                            className="subcategory-item"
                            onClick={() => handleSubCategoryClick(cat, sub)}
                          >
                            {sub.name}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <Link to="/new-arrivals" className="nav-link">
              New Arrival
            </Link>
            <Link to="/personalised" className="nav-link">
              Personalised Jewellery
            </Link>
            <Link to="/productcatlog" className="nav-link">
              Bestsellers
            </Link>
            {/* <Link to="/blogs" className="nav-link">
              Blog
            </Link> */}
            <div 
            ref={infoDropdownRef}
            className={`dropdown info-dropdown ${isInfoOpen ? "open" : ""}`}>
  <span
    className="nav-link dropdown-link"
    onClick={() => setIsInfoOpen((prev) => !prev)}
  >
    Info <ChevronDown size={16} />
  </span>

  <div className="dropdown-menu-custom">
    {cmsPages.length === 0 && (
      <div className="subcategory-muted">No pages found</div>
    )}

    {cmsPages.map((page) => (
      <div
        key={page.id}
        className="subcategory-item"
        onClick={() => handleCmsClick(page)}
      >
        {page.title}
      </div>
    ))}
  </div>
</div>

          </nav>

          {/* Header Actions */}
          <div className="header-actions">
            <div className="search-box">
              <input type="search" placeholder="Search..." />
            </div>

            <button className="icon-btn" onClick={handleProfileClick}>
              <User size={22} strokeWidth={1.8} />
            </button>

            {/* ✅ WISHLIST */}
            <button className="icon-btn" onClick={handleWishlistClick}>
              <Heart size={22} strokeWidth={1.8} />
            </button>

            <button className="icon-btn cart-btn" onClick={handleCartClick}>
              <ShoppingCart size={22} strokeWidth={1.8} />

              {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
            </button>
          </div>
        </div>
      </header>
    </>
  );
}

export default Header;
