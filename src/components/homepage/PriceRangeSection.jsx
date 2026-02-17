import "./PriceRangeSection.css";
import homeCollage from "../../assets/images/homecollage1.png";


function PriceRangeSection() {
  const priceRanges = [
    {
      title: "Under ₹ 599",
      image:
        "https://images.pexels.com/photos/1454172/pexels-photo-1454172.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      title: "Under ₹ 999",
      image:
        "https://images.pexels.com/photos/1454171/pexels-photo-1454171.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      title: "Under ₹ 1999",
      image:
        "https://images.pexels.com/photos/1454171/pexels-photo-1454171.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
    {
      title: "Under ₹ 2999",
      image:
        "https://images.pexels.com/photos/1454172/pexels-photo-1454172.jpeg?auto=compress&cs=tinysrgb&w=600",
    },
  ];

  return (
    <section className="price-range-section">
      <div className="price-range-container">
        <div
  className="special-offers-card"
  style={{ backgroundImage: `url(${homeCollage})` }}
>

          <div className="special-offers-content">
            <h3 className="special-title">Special</h3>
            <h3 className="offers-title">Offers</h3>
            <h3 className="products-title">Products</h3>
            <button className="explore-btn">EXPLORE PRODUCTS</button>
          </div>
        </div>

        <div className="price-cards-grid">
          {priceRanges.map((range, index) => (
            <div key={index} className="price-card">
              <div className="price-card-image">
                <img src={range.image} alt={range.title} />
                <div className="price-overlay">
                  <h4 className="price-title">{range.title}</h4>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default PriceRangeSection;
