import "./HeroSection.css";

function HeroSection() {
  return (
    <section className="hero-section">
      <div className="hero-content">
        <div className="hero-text">
          <h1 className="hero-title">
            <span className="silver-text">Silver</span>
            <span className="boys-bali">Boys Bali</span>
            <span className="discount">5%</span>
            <span className="off-text">OFF</span>
          </h1>
          <div className="hero-badge">
            <p className="prepaid-text">on All Prepaid</p>
            <p className="orders-text">Orders</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
