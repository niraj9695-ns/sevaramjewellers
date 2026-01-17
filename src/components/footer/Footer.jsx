import {
  Facebook,
  Instagram,
  Youtube,
  Pinterest,
  MessageCircle,
} from "lucide-react";

import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Links Section */}
        <div className="footer-links">
          <ul>
            <li>Home</li>
            <li>Shop by Category</li>
            <li>New Arrival</li>
            <li>Personalised Jewellery</li>
            <li>Bestsellers</li>
            <li>Track Your Order</li>
          </ul>

          <ul>
            <li>Orders</li>
            <li>Bulk Inquiry</li>
            <li>Shop By Category</li>
          </ul>

          <ul>
            <li>FAQ</li>
            <li>Blogs</li>
            <li>About Us</li>
            <li>Brand Story</li>
            <li>Job's</li>
            <li>Privacy policy</li>
            <li>Collab With Us</li>
            <li>Customer Reviews</li>
            <li>Return and Refund</li>
            <li>Terms of Condition</li>
          </ul>
        </div>

        {/* Contact Section */}
        <div className="footer-contact">
          <h4>GET IN TOUCH</h4>

          <p>
            Khushbu Jewellers, <br />
            CYB-5, Khushbu jewellers, Heavy Industrial Area, Heavy Industrial
            Area Phase II, Basni, Jodhpur, Rajasthan 342005
          </p>

          <a href="mailto:info@khushbujewellers.com" className="footer-link">
            info@khushbujewellers.com
          </a>

          <p className="gst">GST No. 08MQCPS9310R1ZS</p>

          <p>
            (Trade Name: KHUSHBU JEWELLERS,
            <br />
            Legal Name: PIYUSH SONI)
          </p>

          <a href="tel:+919116010685" className="footer-link">
            +91 91160 10685 <span>(10 AM to 8 PM)</span>
          </a>
        </div>
      </div>

      {/* Social Icons */}
      <div className="footer-social">
        <Facebook />
        <Instagram />
        <Youtube />
        {/* <Pinterest /> */}
        {/* <Snapchat /> */}
      </div>

      {/* Copyright */}
      <div className="footer-bottom">
        © 2026, Sevaram Jewellers all rights reserved.
      </div>
    </footer>
  );
}
