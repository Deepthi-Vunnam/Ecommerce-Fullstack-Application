import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import api from "../api/api";
import { CLEARCART, loadCart } from "../Redux/Cart/CartSlice";
import { useAuth } from "../Utilities/AuthContext";
import "./Header.css";

export const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuth();

  const cartData = useSelector((state) => state.cart);
  const [wishlist, setWishlist] = useState([]);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const loadWishlist = async () => {
    try {
      const { data } = await api.get("/wishlist");
      setWishlist(data.items || []);
    } catch {
      setWishlist([]);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      dispatch(loadCart());
      api.get("/wishlist")
        .then(({ data }) => setWishlist(data.items || []))
        .catch(() => setWishlist([]));
    } else {
      dispatch(CLEARCART());
      Promise.resolve().then(() => setWishlist([]));
    }
  }, [dispatch, isAuthenticated]);

  useEffect(() => {
    const refreshWishlist = () => loadWishlist();

    window.addEventListener("wishlistUpdated", refreshWishlist);

    return () => {
      window.removeEventListener("wishlistUpdated", refreshWishlist);
    };
  }, []);

  const handleLogout = async () => {
    await logout();
    setWishlist([]);
    navigate("/login");
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="custom-navbar">
      <div className="nav-shell">
        <div className="nav-topline">
          <Link className="brand-logo" to="/home" onClick={closeMenu}>
            <span className="brand-mark">PH</span>
            Product Hub
          </Link>

          <button
            type="button"
            className="nav-menu-toggle"
            onClick={() => setMenuOpen((value) => !value)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            <span />
            <span />
            <span />
          </button>
        </div>

        <div className={`nav-content ${menuOpen ? "open" : ""}`}>
          <ul className="nav-center">
            <li>
              <Link className="nav-custom-link" to="/home" onClick={closeMenu}>
                Home
              </Link>
            </li>
            <li>
              <Link className="nav-custom-link" to="/about" onClick={closeMenu}>
                About
              </Link>
            </li>
            <li>
              <Link className="nav-custom-link" to="/products" onClick={closeMenu}>
                Products
              </Link>
            </li>
            <li>
              <Link className="nav-custom-link" to="/contact" onClick={closeMenu}>
                Contact
              </Link>
            </li>
            {/* <li>
              <Link className="nav-custom-link" to="/" onClick={closeMenu}>
                User Form
              </Link>
            </li> */}
            <li>
  <Link className="nav-custom-link" to="/orders" onClick={closeMenu}>
    Orders
  </Link>
</li>
          </ul>

          <div className="nav-actions">
            {isAuthenticated && user && (
              <span className="nav-user" title={user.name}>
                {user.name}
              </span>
            )}

            <div className="wishlist-wrapper">
              <button
                type="button"
                className="icon-badge-btn wishlist-btn"
                onClick={() => setWishlistOpen((value) => !value)}
                aria-label="Open wishlist"
                title="Wishlist"
              >
                <span className="nav-icon">❤️</span>
                <span className="badge-count">{wishlist.length}</span>
              </button>

              {wishlistOpen && (
                <div className="wishlist-dropdown">
                  <h6>My Wishlist</h6>

                  {wishlist.length === 0 ? (
                    <p className="wishlist-empty">No wishlist items</p>
                  ) : (
                    wishlist.map((item) => (
                      <Link
                        className="wishlist-item"
                        key={item.id}
                        to={`/product/${item.id}`}
                        onClick={() => {
                          setWishlistOpen(false);
                          closeMenu();
                        }}
                      >
                        <img src={item.thumbnail} alt={item.title} />

                        <div className="wishlist-details">
                          <p>{item.title}</p>
                          <span>Rs. {item.price}</span>
                        </div>
                      </Link>
                    ))
                  )}
                </div>
              )}
            </div>

            <Link className="icon-badge-btn cart-btn" to="/cart" onClick={closeMenu} title="Cart">
              <span className="cart-glyph" aria-hidden="true" />
              <span className="badge-count">{cartData.length}</span>
            </Link>

            {isAuthenticated ? (
              <button className="logout-btn" onClick={handleLogout}>
                Logout
              </button>
            ) : (
              <Link className="logout-btn" to="/login" onClick={closeMenu}>
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};
