import { MapPin, Check } from "lucide-react";
import "./AddressSelector.css";

export default function AddressSelector({
  addresses,
  selectedAddressId,
  onSelectAddress,
}) {
  return (
    <div className="address-list">
      {addresses.map((address) => (
        <div
          key={address.id}
          className={`address-card ${
            selectedAddressId === address.id ? "active" : ""
          }`}
          onClick={() => onSelectAddress(address.id)}
        >
          <div className="address-content">
            <div className="address-left">
              <MapPin size={20} className="pin-icon" />
              <div>
                <div className="address-name-row">
                  <h3>{address.name}</h3>
                  {address.is_default && (
                    <span className="default-badge">Default</span>
                  )}
                </div>

                <p className="address-text">{address.phone}</p>

                <p className="address-text">
                  {address.address_line1}
                  {address.address_line2 && `, ${address.address_line2}`}
                </p>

                <p className="address-text">
                  {address.city}, {address.state} - {address.pincode}
                </p>
              </div>
            </div>

            {selectedAddressId === address.id && (
              <Check size={20} className="check-icon" />
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
