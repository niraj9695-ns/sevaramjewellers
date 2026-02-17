import { useState, useEffect } from "react";
import axios from "axios";
import { ChevronLeft, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";

import AddressSelector from "../components/checkout/AddressSelector";
import AddressForm from "../components/checkout/AddressForm";
import CouponSection from "../components/checkout/CouponSection";
import OrderSummary from "../components/checkout/OrderSummary";


import "./Checkout.css";

const BASE_URL = "https://www.sevaramjewellers.com/sevaramjwellers/api/addresses";
function getToken() {
  return localStorage.getItem("token");
}

const APPLY_COUPON_URL =
  "https://www.sevaramjewellers.com/sevaramjwellers/api/cart/apply-coupon";


const CHECKOUT_SUMMARY_URL =
  "https://www.sevaramjewellers.com/sevaramjwellers/api/checkout/summary";



export default function Checkout() {
  const [addresses, setAddresses] = useState([]);
  const [loadingAddresses, setLoadingAddresses] = useState(false);

  const [selectedAddressId, setSelectedAddressId] = useState(null);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState("prepaid");
 const navigate = useNavigate();

 const [orderDetails, setOrderDetails] = useState({
  subtotal: 0,
  gst: 0,
  discount: 0,
  shipping: 0,
  total: 0,
});


  /* ---------------- FETCH ADDRESSES ---------------- */
  const fetchAddresses = async () => {
    try {
      setLoadingAddresses(true);

      const res = await axios.get(BASE_URL, {
        headers: {
          "Content-Type": "application/json",
          "x-authorization": getToken(),
        },
      });

      if (res.data?.status && Array.isArray(res.data.data)) {
        const fetchedAddresses = res.data.data;
        setAddresses(fetchedAddresses);

        const defaultAddress = fetchedAddresses.find(a => a.is_default);
        if (defaultAddress) {
          setSelectedAddressId(defaultAddress.id);
        }
      } else {
        setAddresses([]);
      }
    } catch (error) {
      console.error("Failed to fetch addresses", error);
      setAddresses([]);
    } finally {
      setLoadingAddresses(false);
    }
  };

  const fetchCheckoutSummary = async () => {
  try {
    const res = await axios.get(CHECKOUT_SUMMARY_URL, {
      headers: {
        "Content-Type": "application/json",
        "x-authorization": getToken(),
      },
    });

    if (res.data?.status) {
      const summary = res.data.data.summary;

      setOrderDetails({
        subtotal: Number(summary.subtotal) || 0,
        gst: Number(summary.gst) || 0,
        discount: Number(summary.discount) || 0,
        shipping: 0,
        total: Number(summary.total) || 0,
      });
    }
  } catch (error) {
    console.error("Failed to fetch checkout summary", error);
  }
};


useEffect(() => {
  fetchAddresses();
  fetchCheckoutSummary();
}, []);


  /* ---------------- ADD ADDRESS ---------------- */
  const handleAddAddress = async (formData) => {
    try {
      const res = await axios.post(
        BASE_URL,
        formData,
        {
          headers: {
            "Content-Type": "application/json",
            "x-authorization": getToken(),
          },
        }
      );

      if (res.data?.status && res.data.data) {
        const newAddress = res.data.data;
        setAddresses(prev => [...prev, newAddress]);
        setSelectedAddressId(newAddress.id);
        setShowAddressForm(false);
      }
    } catch (error) {
      console.error("Failed to add address", error);
      alert("Failed to add address");
    }
  };

  /* ---------------- COUPONS ---------------- */
const handleApplyCoupon = async (code) => {
  try {
    const res = await axios.post(
      APPLY_COUPON_URL,
      { code: code },
      {
        headers: {
          "Content-Type": "application/json",
          "x-authorization": getToken(),
        },
      }
    );

    if (res.data?.status) {

      const summary = res.data.data.summary;

      setOrderDetails({
        subtotal: Number(summary.subtotal) || 0,
        gst: Number(summary.gst) || 0,
        discount: Number(summary.discount) || 0,
        shipping: 0,
        total: Number(summary.total) || 0,
      });

      setAppliedCoupon(code);

      return {
        success: true,
        message: res.data.message || "Coupon applied successfully",
      };
    }

    return {
      success: false,
      message: res.data.message || "Invalid coupon",
    };
  } catch (error) {
    console.error("Apply coupon error:", error);

    return {
      success: false,
      message:
        error.response?.data?.message ||
        "Failed to apply coupon",
    };
  }
};


const handleRemoveCoupon = async () => {
  setAppliedCoupon(null);
  fetchCheckoutSummary(); // refresh totals from backend
};


  /* ------------ OPEN RAZORPAY ------------ */
const openRazorpay = (razorpayOrder) => {

  const options = {
    key: razorpayOrder.key,          // from backend
    amount: razorpayOrder.amount,    // in paise
    currency: "INR",
    name: "Sevaram Jewellers",
    description: "Order Payment",
    order_id: razorpayOrder.order_id,

handler: async function (response) {
  try {
    console.log("Razorpay Response:", response);

    const verifyRes = await axios.post(
      "https://www.sevaramjewellers.com/sevaramjwellers/api/payment/verify",
      {
        razorpay_order_id: response.razorpay_order_id,
        razorpay_payment_id: response.razorpay_payment_id,
        razorpay_signature: response.razorpay_signature,
      },
      {
        headers: {
          "Content-Type": "application/json",
          "x-authorization": getToken(),
        },
      }
    );

    if (verifyRes.data.status) {
      alert("Payment Successful & Order Placed");
    } else {
      alert(verifyRes.data.message || "Payment verification failed");
    }

  } catch (err) {
    console.log("VERIFY ERROR:", err.response?.data || err);
    alert(err.response?.data?.message || "Verification error");
  }
}
,

    theme: { color: "#c79b3b" },
  };

  const rzp = new window.Razorpay(options);
  rzp.open();
};

/* ---------------- PLACE ORDER ---------------- */
const handlePlaceOrder = async () => {

  if (!selectedAddressId) {
    alert("Please select a delivery address");
    return;
  }

  try {

    const orderRes = await axios.post(
      "https://www.sevaramjewellers.com/sevaramjwellers/api/checkout/place-order",
      {
        address_id: selectedAddressId,
        payment_method:
          selectedPaymentMethod === "cod" ? "cod" : "online",
      },
      {
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          "x-authorization": getToken(),
        },
      }
    );

    console.log("PLACE ORDER RESPONSE:", orderRes.data);

    // ✅ COD FLOW
    if (selectedPaymentMethod === "cod") {
      alert("Order placed successfully (COD)");
      return;
    }

    // ✅ ONLINE PAYMENT FLOW
    if (orderRes.data?.success && orderRes.data?.razorpay) {

      const razorpayData = {
  key: orderRes.data.razorpay.key,
  amount: orderRes.data.razorpay.amount,
  order_id: orderRes.data.razorpay.order_id
};

      openRazorpay(razorpayData);

    } else {
      alert("Failed to initiate payment");
    }

  } catch (error) {
    console.log("PLACE ORDER ERROR:", error.response?.data);
    alert(error.response?.data?.message || "Unable to place order");
  }
};


 

  return (
    <div className="checkout-page">
      <div className="checkout-container">
       <button
  className="back-btn"
  onClick={() => navigate("/cart")}
>
  <ChevronLeft size={20} />
  <span>Back to Cart</span>
</button>


        <h1 className="checkout-title">Checkout</h1>

        <div className="checkout-grid">
          {/* LEFT */}
          <div className="checkout-left">
            <div className="card">
              <div className="card-header">
                <h2>Delivery Address</h2>
                {!showAddressForm && (
                  <button
                    className="add-address-btn"
                    onClick={() => setShowAddressForm(true)}
                  >
                    <Plus size={16} /> Add New Address
                  </button>
                )}
              </div>

              {showAddressForm ? (
                <AddressForm
                  onSubmit={handleAddAddress}
                  onCancel={() => setShowAddressForm(false)}
                />
              ) : loadingAddresses ? (
                <p>Loading addresses...</p>
              ) : (
                <AddressSelector
                  addresses={addresses}
                  selectedAddressId={selectedAddressId}
                  onSelectAddress={setSelectedAddressId}
                />
              )}
            </div>

            <div className="card">
              <h2>Payment Method</h2>

              <div className="payment-option">
                <input
                  type="radio"
                  checked={selectedPaymentMethod === "prepaid"}
                  onChange={() => setSelectedPaymentMethod("prepaid")}
                />
                <div>
                  <h3>Online Payment</h3>
                  <p>UPI, Cards, Net Banking</p>
                  {/* <small>Extra 5% off on prepaid orders</small> */}
                </div>
              </div>

              <div className="payment-option">
                <input
                  type="radio"
                  checked={selectedPaymentMethod === "cod"}
                  onChange={() => setSelectedPaymentMethod("cod")}
                />
                <div>
                  <h3>Cash on Delivery</h3>
                  <p>Pay when you receive</p>
                </div>
              </div>
            </div>

           <CouponSection
  onApplyCoupon={handleApplyCoupon}
  appliedCoupon={appliedCoupon}
  onRemoveCoupon={handleRemoveCoupon}
  cartTotal={orderDetails.total}
/>


            {/* MOBILE SUMMARY */}
            <div className="mobile-summary">
              <OrderSummary
  subtotal={orderDetails.subtotal}
  gst={orderDetails.gst}
  discount={orderDetails.discount}
  shipping={orderDetails.shipping}
  total={orderDetails.total}
/>



              <button
                className="place-order-btn"
                onClick={handlePlaceOrder}
                disabled={!selectedAddressId}
              >
                Place Order
              </button>

              {/* <button className="international-btn">
                For International
              </button> */}
            </div>
          </div>

          {/* DESKTOP RIGHT */}
          <div className="checkout-right">
            <OrderSummary
  subtotal={orderDetails.subtotal}
  gst={orderDetails.gst}
  discount={orderDetails.discount}
  shipping={orderDetails.shipping}
  total={orderDetails.total}
/>

            <button
              className="place-order-btn"
              onClick={handlePlaceOrder}
              disabled={!selectedAddressId}
            >
              Place Order
            </button>

            {/* <button className="international-btn">
              For International
            </button> */}
          </div>
        </div>
      </div>
    </div>
  );
}
