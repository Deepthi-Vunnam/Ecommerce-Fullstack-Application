import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import api from "../api/api";
import { CLEARCART } from "../Redux/Cart/CartSlice";
import "./Customer.css";

export const Customer = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [customer, setCustomer] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async () => {
    if (
      !customer.name.trim() ||
      !customer.email.trim() ||
      !customer.phone.trim() ||
      !customer.address.trim()
    ) {
      alert("Please fill all details");
      return;
    }

    setLoading(true);
    setError("");

    try {
      // POST the checkout details to the Django backend
      await api.post("/orders", {
        name: customer.name,
        email: customer.email,
        phone: customer.phone,
        address: customer.address,
      });

      // Clear the Redux cart slice
      dispatch(CLEARCART());

      alert("✅ Order Confirmed Successfully!");
      navigate("/orders");
    } catch (err) {
      setError(
        err.response?.data?.message || 
        "Something went wrong while placing the order. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
  <div className="customer-container">
    <h2>Customer Details</h2>

    {error && (
      <div className="customer-error" style={{ color: "#ef4444", marginBottom: "1rem", fontWeight: "600", textAlign: "center" }}>
        {error}
      </div>
    )}

    <input
      type="text"
      placeholder="Enter Name"
      value={customer.name}
      disabled={loading}
      onChange={(e) =>
        setCustomer({ ...customer, name: e.target.value })
      }
    />

    <input
      type="email"
      placeholder="Enter Email"
      value={customer.email}
      disabled={loading}
      onChange={(e) =>
        setCustomer({ ...customer, email: e.target.value })
      }
    />

    <input
      type="tel"
      placeholder="Enter Phone Number"
      value={customer.phone}
      disabled={loading}
      onChange={(e) =>
        setCustomer({ ...customer, phone: e.target.value })
      }
    />

    <textarea
      rows="4"
      placeholder="Enter Address"
      value={customer.address}
      disabled={loading}
      onChange={(e) =>
        setCustomer({ ...customer, address: e.target.value })
      }
    />

    <button 
      className="confirm-order-btn" 
      onClick={handleSubmit}
      disabled={loading}
    >
      {loading ? "Processing..." : "Confirm Order"}
    </button>
  </div>
)
};