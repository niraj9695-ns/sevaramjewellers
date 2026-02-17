import { useState, useEffect } from "react";
import { ArrowLeft, Plus, Edit2, Trash2, MapPin } from "lucide-react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import "./YourAddresses.css";

const BASE_URL = "https://www.sevaramjewellers.com/sevaramjwellers/api/addresses";

/* =========================
   TOKEN HELPER
   ========================= */
function getToken() {
  return localStorage.getItem("token");
}

export default function YourAddresses({ onBack }) {
  const [addresses, setAddresses] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  /* =========================
     FETCH ADDRESSES (READ)
     ========================= */
  useEffect(() => {
    fetchAddresses();
  }, []);

  async function fetchAddresses() {
    try {
      setLoading(true);

      const res = await fetch(BASE_URL, {
        headers: {
          "Content-Type": "application/json",
          "x-authorization": getToken(),
        },
      });

      const result = await res.json();

      if (result?.status && Array.isArray(result.data)) {
        setAddresses(result.data);
      } else {
        setAddresses([]);
      }
    } catch (err) {
      console.error(err);
      setAddresses([]);
      toast.error("Failed to load addresses");
    } finally {
      setLoading(false);
    }
  }

  /* =========================
     CREATE / UPDATE
     ========================= */
  async function saveAddress() {
    const isEdit = Boolean(editingAddress);
    const toastId = toast.loading(
      isEdit ? "Updating address..." : "Adding address..."
    );

    try {
      const payload = {
        name: formData.name,
        phone: formData.phone,
        address: formData.address,
        city: formData.city,
        state: formData.state,
        pincode: formData.pincode,
      };

      const url = isEdit ? `${BASE_URL}/${editingAddress.id}` : BASE_URL;

      const method = isEdit ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          "x-authorization": getToken(),
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Save failed");

      toast.update(toastId, {
        render: isEdit
          ? "Address updated successfully"
          : "Address added successfully",
        type: "success",
        isLoading: false,
        autoClose: 2500,
      });

      closeModal();
      fetchAddresses();
    } catch (err) {
      console.error(err);
      toast.update(toastId, {
        render: isEdit ? "Failed to update address" : "Failed to add address",
        type: "error",
        isLoading: false,
        autoClose: 3000,
      });
    }
  }

  /* =========================
     DELETE
     ========================= */
  async function deleteAddress(id) {
    if (!window.confirm("Are you sure you want to delete this address?"))
      return;

    const toastId = toast.loading("Deleting address...");

    try {
      const res = await fetch(`${BASE_URL}/${id}`, {
        method: "DELETE",
        headers: {
          "x-authorization": getToken(),
        },
      });

      if (!res.ok) throw new Error("Delete failed");

      toast.update(toastId, {
        render: "Address deleted successfully",
        type: "success",
        isLoading: false,
        autoClose: 2500,
      });

      fetchAddresses();
    } catch (err) {
      console.error(err);
      toast.update(toastId, {
        render: "Failed to delete address",
        type: "error",
        isLoading: false,
        autoClose: 3000,
      });
    }
  }

  /* =========================
     HANDLERS
     ========================= */
  function handleSubmit(e) {
    e.preventDefault();
    saveAddress();
  }

  function openModal(address = null) {
    if (address) {
      setEditingAddress(address);
      setFormData({
        name: address.name,
        phone: address.phone,
        address: address.address,
        city: address.city,
        state: address.state,
        pincode: address.pincode,
      });
    } else {
      setEditingAddress(null);
      setFormData({
        name: "",
        phone: "",
        address: "",
        city: "",
        state: "",
        pincode: "",
      });
    }
    setIsModalOpen(true);
  }

  function closeModal() {
    setIsModalOpen(false);
    setEditingAddress(null);
  }

  /* =========================
     UI
     ========================= */
  if (loading) {
    return (
      <div className="addresses-container">
        <p className="loading-text">Loading addresses...</p>
      </div>
    );
  }

  return (
    <div className="addresses-container">
      <ToastContainer position="top-right" />

      <button className="ls-back-btn" onClick={onBack}>
        <ArrowLeft size={18} /> Back
      </button>

      <div className="addresses-header">
        <h2>Your Addresses</h2>
        <button className="add-btn" onClick={() => openModal()}>
          <Plus size={18} /> Add Address
        </button>
      </div>

      {addresses.length === 0 ? (
        <div className="empty-state">
          <MapPin size={64} />
          <p>No addresses saved yet.</p>
          <button className="link-btn" onClick={() => openModal()}>
            Add your first address
          </button>
        </div>
      ) : (
        <div className="address-grid">
          {addresses.map((addr) => (
            <div key={addr.id} className="address-card">
              <h3>{addr.name}</h3>
              <p>{addr.phone}</p>
              <p>{addr.address}</p>
              <p>
                {addr.city}, {addr.state} {addr.pincode}
              </p>

              <div className="card-actions">
                <button className="edit-btn" onClick={() => openModal(addr)}>
                  <Edit2 size={14} /> Edit
                </button>
                <button
                  className="delete-btn"
                  onClick={() => deleteAddress(addr.id)}
                >
                  <Trash2 size={14} /> Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>{editingAddress ? "Edit Address" : "Add New Address"}</h3>

            <form onSubmit={handleSubmit} className="address-form">
              {[
                ["name", "Full Name"],
                ["phone", "Phone"],
                ["address", "Address"],
                ["city", "City"],
                ["state", "State"],
                ["pincode", "Pincode"],
              ].map(([key, label]) => (
                <input
                  key={key}
                  placeholder={label}
                  required
                  value={formData[key]}
                  onChange={(e) =>
                    setFormData({ ...formData, [key]: e.target.value })
                  }
                />
              ))}

              <div className="form-actions">
                <button type="submit" className="primary-btn">
                  {editingAddress ? "Update Address" : "Add Address"}
                </button>
                <button
                  type="button"
                  className="secondary-btn"
                  onClick={closeModal}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
