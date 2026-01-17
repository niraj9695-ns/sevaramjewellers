import { Facebook, Instagram, Youtube, Ghost } from "lucide-react";

function TopBar() {
  return (
    <div className="top-bar">
      <div className="social-links">
        <a href="#" aria-label="Facebook">
          <Facebook size={16} />
        </a>

        <a href="#" aria-label="Instagram">
          <Instagram size={16} />
        </a>

        <a href="#" aria-label="YouTube">
          <Youtube size={16} />
        </a>

        {/* <a href="#" aria-label="Pinterest">
          <Pinterest size={16} />
        </a> */}

        <a href="#" aria-label="Snapchat">
          <Ghost size={16} />
        </a>
      </div>

      <div className="welcome-text">Welcome to our store</div>
    </div>
  );
}

export default TopBar;
