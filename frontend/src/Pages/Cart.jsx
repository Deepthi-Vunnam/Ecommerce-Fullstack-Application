import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import {
  loadCart,
  removeCartItem,
  updateCartQuantity,
} from "../Redux/Cart/CartSlice";
import "./Cart.css";

export const Cart = () => {
  const cartData = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [cartError, setCartError] = useState("");

  useEffect(() => {
    dispatch(loadCart())
      .unwrap()
      .catch((error) => {
        setCartError(error.message || "Unable to load cart.");
      });
  }, [dispatch]);

  const totalPrice = cartData.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const changeQuantity = async (item, quantity) => {
    if (quantity < 1) return;

    setCartError("");

    try {
      await dispatch(
        updateCartQuantity({
          id: item.id,
          quantity,
        })
      ).unwrap();
    } catch (error) {
      setCartError(error.message || "Unable to update cart quantity.");
    }
  };

  const removeItem = async (id) => {
    setCartError("");

    try {
      await dispatch(removeCartItem(id)).unwrap();
    } catch (error) {
      setCartError(error.message || "Unable to remove cart item.");
    }
  };

  const handleCheckout = () => {
    if (cartData.length === 0) {
      alert("Your cart is empty");
      return;
    }

    navigate("/customer");
  };

  return (
    <div className="cart-container">
      <div className="cart-products">
        <h2 className="cart-title">
          Shopping Cart ({cartData.length} items)
        </h2>

        {cartError && (
          <p className="cart-page-error">{cartError}</p>
        )}

        {cartData.length === 0 && (
          <div className="empty-cart">
            <h3>Your cart is empty</h3>
            <Link to="/products">Browse Products</Link>
          </div>
        )}

        {cartData.map((item) => (
          <div key={item.id} className="cart-item">
            <Link
              to={`/product/${item.id}`}
              className="cart-left"
            >
              <img
                src={item.thumbnail}
                alt={item.title}
              />
            </Link>

            <div className="cart-center">
              <Link
                to={`/product/${item.id}`}
                className="product-link"
              >
                <h3>{item.title}</h3>
              </Link>

              <p className="price">
                Rs. {item.price * item.quantity}
              </p>

              <p className="delivery">
                Free Delivery
              </p>

              <button
                className="remove-btn"
                onClick={() => removeItem(item.id)}
              >
                REMOVE
              </button>
            </div>

            <div className="cart-right">
              <div className="quantity-box">
                <button
                  type="button"
                  onClick={() =>
                    changeQuantity(
                      item,
                      item.quantity - 1
                    )
                  }
                  disabled={item.quantity <= 1}
                >
                  -
                </button>

                <span>{item.quantity}</span>

                <button
                  type="button"
                  onClick={() =>
                    changeQuantity(
                      item,
                      item.quantity + 1
                    )
                  }
                >
                  +
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="price-details">
        <div className="price-details-header">
          <h3>PRICE DETAILS</h3>
          <span className="price-badge">
            {cartData.length} items
          </span>
        </div>

        <div className="price-row">
          <p>Product total</p>
          <p>Rs. {totalPrice}</p>
        </div>

        <div className="price-row">
          <p>Delivery charges</p>
          <p className="free">FREE</p>
        </div>

        <div className="price-row highlight-row">
          <p>Convenience fee</p>
          <p className="fee">Rs. 0</p>
        </div>

        <div className="total-row">
          <div>
            <p>Total Amount</p>
          </div>

          <h4>Rs. {totalPrice}</h4>
        </div>

        <button
          className="checkout-btn"
          onClick={handleCheckout}
        >
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
};