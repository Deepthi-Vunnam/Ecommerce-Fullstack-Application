import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { addCartItem, loadCart } from "../Redux/Cart/CartSlice";
import { useAuth } from "../Utilities/AuthContext";
import api from "../api/api";
import { 
  FaShoppingCart, 
  FaArrowRight, 
  FaTag, 
  FaTruck, 
  FaLock, 
  FaHeadphonesAlt, 
  FaCheckCircle,
  FaLaptop,
  FaTshirt,
  FaCouch,
  FaMagic
} from "react-icons/fa";
import "../Features/Productlist/Productlist.css";
import "./Home.css";
import { ProductCard } from "../Components/ProductCard";

export const Home = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isAuthenticated } = useAuth();
  const cartData = useSelector((state) => state.cart);

  const [trendingProducts, setTrendingProducts] = useState([]);
  const [recommendedProducts, setRecommendedProducts] = useState([]);
  const [wishlistIds, setWishlistIds] = useState([]);
  const [productRatings, setProductRatings] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [cartError, setCartError] = useState("");

  const goToLogin = () => navigate("/login");

  useEffect(() => {
    if (isAuthenticated) {
      dispatch(loadCart()).catch(() => {});
    }
  }, [dispatch, isAuthenticated]);

  useEffect(() => {
    const loadUserProductData = async () => {
      try {
        const [wishlistResponse, ratingsResponse] = await Promise.all([
          api.get("/wishlist"),
          api.get("/ratings"),
        ]);
        setWishlistIds(
          (wishlistResponse.data.items || []).map((item) => item.id)
        );
        setProductRatings(ratingsResponse.data.ratings || {});
      } catch {
        setWishlistIds([]);
        setProductRatings({});
      }
    };
    
    if (isAuthenticated) {
      loadUserProductData();
    }
  }, [isAuthenticated]);

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        setLoading(true);
        setError("");
        
        // Fetch 8 products for trending and 8 products for recommended (offset by 8)
        const [trendingRes, recommendedRes] = await Promise.all([
          axios.get("https://dummyjson.com/products?limit=8"),
          axios.get("https://dummyjson.com/products?limit=8&skip=8")
        ]);

        setTrendingProducts(trendingRes.data.products || []);
        setRecommendedProducts(recommendedRes.data.products || []);
      } catch (err) {
        setError("Unable to load home collections. Please check your network.");
      } finally {
        setLoading(false);
      }
    };

    fetchHomeData();
  }, []);

  const handleAddToCart = async (product) => {
    setCartError("");

    if (!isAuthenticated) {
      navigate("/login");
      return;
    }

    try {
      await dispatch(addCartItem(product)).unwrap();
    } catch (err) {
      setCartError(err.message || "Failed to add item to cart.");
    }
  };

  const isProductInCart = (productId) => {
    return cartData.some((item) => item.id === productId);
  };

  const addToWishlist = async (product) => {
    setCartError("");

    if (!isAuthenticated) {
      goToLogin();
      return;
    }

    try {
      const { data } = await api.post("/wishlist", product);
      const items = data.items || [];
      setWishlistIds(items.map((item) => item.id));
      window.dispatchEvent(new Event("wishlistUpdated"));
    } catch (error) {
      setCartError(error.response?.data?.message || "Unable to update wishlist.");
    }
  };

  const updateProductRating = async (productId, rating) => {
    setCartError("");

    if (!isAuthenticated) {
      goToLogin();
      return;
    }

    try {
      const { data } = await api.post("/ratings", {
        product_id: productId,
        rating,
      });
      setProductRatings(data.ratings || {});
    } catch (error) {
      setCartError(error.response?.data?.message || "Unable to save rating.");
    }
  };

  const categoryCollections = [
    {
      id: "electronics",
      name: "Electronics",
      icon: <FaLaptop />,
      query: "smartphones",
      itemsCount: "120+ Items",
      bgClass: "cat-electronics"
    },
    {
      id: "fashion",
      name: "Fashion Apparel",
      icon: <FaTshirt />,
      query: "mens-shirts",
      itemsCount: "350+ Items",
      bgClass: "cat-fashion"
    },
    {
      id: "home",
      name: "Home Decor",
      icon: <FaCouch />,
      query: "home-decoration",
      itemsCount: "180+ Items",
      bgClass: "cat-home"
    },
    {
      id: "beauty",
      name: "Beauty & Care",
      icon: <FaMagic />,
      query: "beauty",
      itemsCount: "210+ Items",
      bgClass: "cat-beauty"
    }
  ];

  if (loading) {
    return (
      <div className="home-loading-container">
        <div className="home-spinner"></div>
        <p>Loading ProductHub Experience...</p>
      </div>
    );
  }

  // Shared Card component renderer to guarantee identical design
  const renderProductCard = (item) => {
    const inCart = isProductInCart(item.id);
    return (
      <ProductCard
        key={item.id}
        product={item}
        showAddToCart={true}
        showWishlist={true}
        showBrand={true}
        showDescription={true}
        showRatingInput={true}
        inCart={inCart}
        isWishlisted={wishlistIds.includes(item.id)}
        userRating={productRatings[item.id] || 0}
        onAddToCart={handleAddToCart}
        onAddToWishlist={addToWishlist}
        onUpdateRating={updateProductRating}
        onNavigateToCart={() => navigate("/cart")}
        className="home-card"
      />
    );
  };

  return (
    <div className="home-wrapper">
      {cartError && (
        <div className="home-toast-error">
          <span>⚠️ {cartError}</span>
          <button onClick={() => setCartError("")}>×</button>
        </div>
      )}

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-grid">
          <div className="hero-text-content">
            <span className="hero-badge">
              <FaTag /> Grand Launch Offers
            </span>
            <h1>
              Elevate Your <br />
              <span>Shopping Experience</span>
            </h1>
            <p>
              Discover trending tech gadgets, premium fashion, home decor, and beauty essentials. 
              Get the best deals with super-fast delivery and absolute security.
            </p>
            <div className="hero-actions">
              <button className="primary-hero-btn" onClick={() => navigate("/products")}>
                Shop Now <FaArrowRight />
              </button>
              <button className="secondary-hero-btn" onClick={() => navigate("/about")}>
                Our Story
              </button>
            </div>
          </div>
          <div className="hero-visual-content">
            <img
              src="https://img.freepik.com/free-vector/online-shopping-concept-illustration_114360-1084.jpg"
              alt="modern e-commerce graphic"
              className="hero-illustration"
            />
          </div>
        </div>
      </section>

      {/* Highlights Banner */}
      <section className="highlights-section">
        <div className="highlights-grid">
          <div className="highlight-card">
            <div className="highlight-icon-wrapper">
              <FaTruck />
            </div>
            <div className="highlight-info">
              <h3>Free Shipping</h3>
              <p>On all orders above Rs. 499</p>
            </div>
          </div>

          <div className="highlight-card">
            <div className="highlight-icon-wrapper">
              <FaLock />
            </div>
            <div className="highlight-info">
              <h3>100% Secure Payments</h3>
              <p>SSL encrypted transactions</p>
            </div>
          </div>

          <div className="highlight-card">
            <div className="highlight-icon-wrapper">
              <FaHeadphonesAlt />
            </div>
            <div className="highlight-info">
              <h3>24/7 Support</h3>
              <p>Dedicated customer service helpdesk</p>
            </div>
          </div>

          <div className="highlight-card">
            <div className="highlight-icon-wrapper">
              <FaCheckCircle />
            </div>
            <div className="highlight-info">
              <h3>Genuine Products</h3>
              <p>100% authentic quality certified</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Grid Section */}
      <section className="categories-grid-section">
        <div className="section-header">
          <h2>Shop by Categories</h2>
          <span className="section-subtitle">Find items tailored for your lifestyle</span>
        </div>
        <div className="categories-grid">
          {categoryCollections.map((cat) => (
            <div 
              key={cat.id} 
              className={`category-item-card ${cat.bgClass}`}
              onClick={() => navigate(`/products?category=${cat.query}`)}
            >
              <div className="category-icon-bubble">{cat.icon}</div>
              <div className="category-card-details">
                <h3>{cat.name}</h3>
                <span className="category-items-count">{cat.itemsCount}</span>
                <span className="category-explore-cta">
                  Explore <FaArrowRight />
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Trending Products (8 Items Grid matching ProductList grid classes) */}
      <section className="collection-section">
        <div className="section-header">
          <h2>Trending Collections</h2>
          <Link to="/products" className="view-all-link">
            See All Products <FaArrowRight />
          </Link>
        </div>

        {error ? (
          <div className="collection-error">{error}</div>
        ) : (
          <div className="product-container">
            {trendingProducts.map((product) => renderProductCard(product))}
          </div>
        )}
      </section>

      {/* Recommended Products (8 Items Grid matching ProductList grid classes) */}
      <section className="collection-section recommended-section">
        <div className="section-header">
          <h2>Recommended For You</h2>
          <Link to="/products" className="view-all-link">
            See All Products <FaArrowRight />
          </Link>
        </div>

        {error ? (
          <div className="collection-error">{error}</div>
        ) : (
          <div className="product-container">
            {recommendedProducts.map((product) => renderProductCard(product))}
          </div>
        )}
      </section>

      {/* Call To Action Block */}
      <section className="cta-banner-section">
        <div className="cta-banner-content">
          <h2>Ready to Unlock Premium Shopping?</h2>
          <p>Create an account or login to access exclusive coupons, free shipping, and custom wishlist tracks.</p>
          <button className="cta-action-btn" onClick={() => navigate("/products")}>
            Explore Products
          </button>
        </div>
      </section>
    </div>
  );
};