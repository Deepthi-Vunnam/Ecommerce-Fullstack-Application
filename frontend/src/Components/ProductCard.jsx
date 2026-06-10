import React from "react";
import { Link } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";

export const ProductCard = ({
    product,
    showAddToCart = false,
    showWishlist = false,
    showBrand = false,
    showDescription = false,
    showRatingInput = false,
    inCart = false,
    isWishlisted = false,
    userRating = 0,
    onAddToCart,
    onAddToWishlist,
    onUpdateRating,
    onNavigateToCart,
    className = ""
}) => {
    return (
        <div className={`product-card ${className}`}>
            {/* Card Header (Brand + Wishlist) */}
            {(showBrand || showWishlist) && (
                <div className="product-card-header">
                    {showBrand ? (
                        <span className="product-brand">{product.brand || "ProductHub"}</span>
                    ) : (
                        <span className="product-brand"></span>
                    )}
                    {showWishlist && (
                        <button
                            type="button"
                            className="wishlist-icon"
                            onClick={(e) => {
                                e.preventDefault();
                                e.stopPropagation();
                                if (onAddToWishlist) onAddToWishlist(product);
                            }}
                            aria-label={
                                isWishlisted
                                    ? "Remove from wishlist"
                                    : "Add to wishlist"
                            }
                        >
                            {isWishlisted ? "❤️" : "🤍"}
                        </button>
                    )}
                </div>
            )}

            {/* Thumbnail Image Link */}
            <Link to={`/product/${product.id}`} className="product-image-link">
                <img 
                    src={product.thumbnail} 
                    alt={product.title}
                    onError={(e) => {
                        e.target.src = "https://placehold.co/300x300?text=ProductHub";
                    }}
                />
            </Link>

            {/* Content Section */}
            <div className="product-card-content">
                <Link to={`/product/${product.id}`} className="product-info-link">
                    <h3 className="product-title">{product.title}</h3>
                    {showDescription && (
                        <p className="product-desc">{product.description}</p>
                    )}
                </Link>

                {/* Footer (Price + Rating stars label) */}
                <div className="product-card-footer">
                    <span className="product-price">Rs. {product.price}</span>
                    <span className="product-rating">★ {product.rating?.toFixed(1) || "4.5"}</span>
                </div>

                {/* Interactive Rating stars */}
                {showRatingInput && (
                    <div className="product-rating-input">
                        <span className="rating-label">Your rating:</span>
                        <div className="stars-row">
                            {Array.from({ length: 5 }, (_, index) => {
                                const value = index + 1;
                                return (
                                    <button
                                        key={value}
                                        type="button"
                                        className={`star-button ${userRating >= value ? "filled" : ""}`}
                                        onClick={(e) => {
                                            e.preventDefault();
                                            e.stopPropagation();
                                            if (onUpdateRating) onUpdateRating(product.id, value);
                                        }}
                                    >
                                        {userRating >= value ? "★" : "☆"}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                )}

                {/* Add to Cart Actions */}
                {showAddToCart && (
                    <div className="product-card-action">
                        {inCart ? (
                            <button 
                                className="card-cart-btn in-cart"
                                onClick={(e) => {
                                    e.preventDefault();
                                    e.stopPropagation();
                                    if (onNavigateToCart) onNavigateToCart();
                                }}
                            >
                                Go To Cart
                            </button>
                        ) : (
                            <button 
                                className="card-cart-btn"
                                onClick={(e) => {
                                    e.preventDefault();
                                    e.stopPropagation();
                                    if (onAddToCart) onAddToCart(product);
                                }}
                            >
                                <FaShoppingCart /> Add To Cart
                            </button>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProductCard;
