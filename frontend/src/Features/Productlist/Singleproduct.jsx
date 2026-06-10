import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
    addCartItem,
    loadCart,
    removeCartItem,
} from "../../Redux/Cart/CartSlice";
import { useAuth } from "../../Utilities/AuthContext";
import "./Singleproduct.css";

export const Singleproduct = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { isAuthenticated } = useAuth();
    const cartData = useSelector((state) => state.cart);
    const { id } = useParams();
    const [singlepro, setSinglePro] = useState({});
    const [cartError, setCartError] = useState("");

    useEffect(() => {
        if (isAuthenticated) {
            dispatch(loadCart()).catch(() => {});
        }
    }, [dispatch, isAuthenticated]);

    useEffect(() => {
        async function singleP() {
            const { data } = await axios.get(`https://dummyjson.com/products/${id}`);
            setSinglePro(data);
        }

        singleP();
    }, [id]);

    const existingProduct = cartData.find((item) => item.id === singlepro.id);

    const handleAddToCart = async () => {
        setCartError("");

        if (!isAuthenticated) {
            navigate("/login");
            return;
        }

        try {
            await dispatch(addCartItem(singlepro)).unwrap();
        } catch (error) {
            if (error.status === 401 && !isAuthenticated) {
                navigate("/login");
            } else {
                setCartError(error.message || "Unable to add item. Please try again.");
            }
        }
    };

    const handleRemoveFromCart = async () => {
        setCartError("");

        if (!singlepro.id) {
            return;
        }

        if (!isAuthenticated) {
            navigate("/login");
            return;
        }

        try {
            await dispatch(removeCartItem(singlepro.id)).unwrap();
        } catch (error) {
            if (error.status === 401 && !isAuthenticated) {
                navigate("/login");
            } else {
                setCartError(error.message || "Unable to remove item. Please try again.");
            }
        }
    };

    return (
        <div className="single-product-container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div className="back-link-wrapper" style={{ width: 'min(950px, 100%)', marginBottom: '1rem', alignSelf: 'center' }}>
                <Link to="/products" style={{ color: '#2563eb', textDecoration: 'none', fontWeight: '600', display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                    ← Back to Products
                </Link>
            </div>
            
            <div className="single-product-card">
                <div className="single-product-image">
                    {singlepro.thumbnail && (
                        <img
                            src={singlepro.thumbnail}
                            alt={singlepro.title}
                            className="single-product-image-img"
                        />
                    )}
                </div>

                <div className="single-product-details">
                    <h2 className="single-product-title">{singlepro.title}</h2>

                    <div className="single-product-rating-row" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', margin: '0.25rem 0' }}>
                        <span className="single-rating-badge" style={{ backgroundColor: '#fef3c7', color: '#d97706', padding: '0.2rem 0.5rem', borderRadius: '6px', fontSize: '0.85rem', fontWeight: 'bold' }}>
                            ★ {singlepro.rating?.toFixed(1) || "4.5"}
                        </span>
                        <span className="single-rating-text" style={{ fontSize: '0.82rem', color: '#64748b' }}>
                            Customer Rating
                        </span>
                    </div>

                    <p className="single-product-description">
                        {singlepro.description}
                    </p>

                    <h4 className="single-product-price">Rs. {singlepro.price}</h4>

                    <div className="single-product-actions">
                        {existingProduct ? (
                            <Link to="/cart" className="action-button primary-button">
                                Go To Cart
                            </Link>
                        ) : (
                            <button
                                className="action-button primary-button"
                                onClick={handleAddToCart}
                                disabled={!singlepro.id}
                            >
                                Add To Cart
                            </button>
                        )}
                    </div>

                    {cartError && <p className="cart-action-error">{cartError}</p>}
                </div>
            </div>
        </div>
    );
};
