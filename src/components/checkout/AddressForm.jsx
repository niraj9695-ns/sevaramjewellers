import { useState } from "react";
import { X } from "lucide-react";
import "./AddressForm.css";

export default function AddressForm({ onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    full_name: "",
    phone: "",
    address_line1: "",
    address_line2: "",
    city: "",
    state: "",
    pincode: "",
    is_default: false,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  return (
    <div className="address-form">
      <div className="address-form-header">
        <h3>Add New Address</h3>
        <button onClick={onCancel} className="close-btn">
          <X size={20} />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="form-body">
        <div className="grid-2">
          <div>
            <label>Full Name</label>
            <input
              type="text"
              name="full_name"
              value={formData.full_name}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label>Phone Number</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              pattern="[0-9]{10}"
            />
          </div>
        </div>

        <div>
          <label>Address Line 1</label>
          <input
            type="text"
            name="address_line1"
            value={formData.address_line1}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Address Line 2 (Optional)</label>
          <input
            type="text"
            name="address_line2"
            value={formData.address_line2}
            onChange={handleChange}
          />
        </div>

        <div className="grid-3">
          <div>
            <label>City</label>
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label>State</label>
            <input
              type="text"
              name="state"
              value={formData.state}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label>Pincode</label>
            <input
              type="text"
              name="pincode"
              value={formData.pincode}
              onChange={handleChange}
              required
              pattern="[0-9]{6}"
            />
          </div>
        </div>

        <div className="checkbox-row">
          <input
            type="checkbox"
            name="is_default"
            id="is_default"
            checked={formData.is_default}
            onChange={handleChange}
          />
          <label htmlFor="is_default">Set as default address</label>
        </div>

        <div className="form-actions">
          <button type="submit" className="save-btn">
            Save Address
          </button>
          <button type="button" onClick={onCancel} className="cancel-btn">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
