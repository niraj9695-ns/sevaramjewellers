import { Routes, Route } from "react-router-dom";
import Header from "../components/homepage/Header";
import Footer from "../components/footer/Footer";

// pages
import HomePage from "../pages/HomePage";
import AuthPage from "../pages/AuthPage";
import ProductListingPage from "../pages/ProductListingPage";
import ProfilePage from "../pages/ProfilePage";
import ProductDetailsPage from "../pages/ProductDetailsPage";
import CartPage from "../pages/CartPage"; // ✅ ADD THIS
import WishlistPage from "../pages/WishlistPage";

export default function PublicRoutes() {
  return (
    <>
      <Header />

      <Routes>
        {/* Home */}
        <Route path="/" element={<HomePage />} />
        {/* Auth */}
        <Route path="/login" element={<AuthPage />} />
        {/* Product listing */}
        <Route path="/productcatlog" element={<ProductListingPage />} />
        {/* Collection based listing */}
        <Route path="/collections/:slug" element={<ProductListingPage />} />
        {/* Product details */}
        <Route path="/product/:productId" element={<ProductDetailsPage />} />
        {/* Cart */}
        <Route path="/cart" element={<CartPage />} /> {/* ✅ NEW ROUTE */}
        {/* Profile */}
        <Route path="/profile" element={<ProfilePage />} />
        {/* wishlist */}
        <Route path="/wishlist" element={<WishlistPage />} />
      </Routes>

      <Footer />
    </>
  );
}
