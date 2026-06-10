import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/api";
import "./Orders.css";

export const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError("");
      const { data } = await api.get("/orders");
      setOrders(data.orders || []);
    } catch (err) {
      setError(
        err.response?.data?.message || 
        "Failed to load your orders. Please check your connection and try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const formatDate = (dateString) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-IN", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (loading) {
    return (
      <div className="orders-status-container">
        <div className="premium-spinner"></div>
        <p>Retrieving your orders...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="orders-status-container">
        <div className="error-icon">⚠️</div>
        <h3>Oops! Something went wrong</h3>
        <p className="error-message">{error}</p>
        <button className="retry-btn" onClick={fetchOrders}>
          Try Again
        </button>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="orders-status-container empty-orders-state">
        <div className="empty-cart-icon">🛍️</div>
        <h2>No Orders Found</h2>
        <p>Looks like you haven't placed any orders yet. Let's find something cool for you!</p>
        <Link to="/products" className="shop-now-btn">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="orders-page-container">
      <div className="orders-header-section">
        <h1>Your Orders History</h1>
        <p className="orders-subtitle">Track and manage your order details</p>
      </div>

      <div className="orders-list">
        {orders.map((order) => (
          <div key={order.id} className="premium-order-card">
            
            {/* Card Header */}
            <div className="order-card-header">
              <div className="header-meta">
                <span className="order-id-badge">Order #{order.id}</span>
                <span className="order-date">{formatDate(order.created_at)}</span>
              </div>
              <span className={`status-pill ${order.status?.toLowerCase() || "confirmed"}`}>
                {order.status || "Confirmed"}
              </span>
            </div>

            {/* Main Content Grid */}
            <div className="order-card-content">
              
              {/* Left Column: Customer details */}
              <div className="order-delivery-details">
                <h4>Delivery Details</h4>
                <div className="details-grid">
                  <div className="details-row">
                    <span className="label">Recipient:</span>
                    <span className="value">{order.customer_name}</span>
                  </div>
                  <div className="details-row">
                    <span className="label">Email:</span>
                    <span className="value">{order.email}</span>
                  </div>
                  <div className="details-row">
                    <span className="label">Phone:</span>
                    <span className="value">{order.phone}</span>
                  </div>
                  <div className="details-row address-row">
                    <span className="label">Address:</span>
                    <span className="value">{order.address}</span>
                  </div>
                </div>
              </div>

              {/* Right Column: Order Items */}
              <div className="ordered-products-section">
                <h4>Ordered Products</h4>
                <div className="products-list-scroll">
                  {order.items?.map((item) => (
                    <div key={item.product_id || item.title} className="order-product-row">
                      <img 
                        src={item.thumbnail || "https://placehold.co/100x100?text=Product"} 
                        alt={item.title} 
                        className="product-row-thumbnail" 
                        onError={(e) => {
                          e.target.src = "https://placehold.co/100x100?text=Product";
                        }}
                      />
                      <div className="product-row-details">
                        <h5>{item.title}</h5>
                        <div className="product-price-info">
                          <span>Rs. {item.price}</span>
                          <span className="multiplier">×</span>
                          <span className="quantity-badge">{item.quantity}</span>
                        </div>
                      </div>
                      <div className="product-row-subtotal">
                        Rs. {(item.price * item.quantity).toFixed(2)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Card Footer */}
            <div className="order-card-footer">
              <div className="total-label">Total Amount Paid</div>
              <div className="total-val">Rs. {Number(order.total_amount).toFixed(2)}</div>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
};