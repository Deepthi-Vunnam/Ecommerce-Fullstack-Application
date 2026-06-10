import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addCartItem, loadCart } from "../../Redux/Cart/CartSlice";
import api from "../../api/api";
import { useAuth } from "../../Utilities/AuthContext";
import "./Productlist.css";
import { FaHeart, FaRegHeart, FaShoppingCart } from "react-icons/fa";
import { ProductCard } from "../../Components/ProductCard";


const PER_PAGE = 10;

const Productlist = () => {
    const navigate = useNavigate();
    const { isAuthenticated } = useAuth();
    const dispatch = useDispatch();
    const cartData = useSelector((state) => state.cart);
    const [searchParams, setSearchParams] = useSearchParams();
    const categoryQuery = searchParams.get("category") || "";

    const [categorylist, setCategorylist] = useState([]);
    const [products, setProducts] = useState([]);
    const [category, setCategory] = useState(categoryQuery);
    const [search, setSearch] = useState("");
    const [page, setPage] = useState(1);
    const [btns, setBtns] = useState(0);
    const [wishlistIds, setWishlistIds] = useState([]);
    const [productRatings, setProductRatings] = useState({});
    const [productError, setProductError] = useState("");

    // Sync state with URL category query parameter
    useEffect(() => {
        setCategory(categoryQuery);
    }, [categoryQuery]);

    useEffect(() => {
        if (isAuthenticated) {
            dispatch(loadCart()).catch(() => {});
        }
    }, [dispatch, isAuthenticated]);

    const goToLogin = () => navigate("/login");

    const isProductInCart = (productId) => {
        return cartData.some((item) => item.id === productId);
    };

    const handleAddToCart = async (product) => {
        setProductError("");

        if (!isAuthenticated) {
            navigate("/login");
            return;
        }

        try {
            await dispatch(addCartItem(product)).unwrap();
        } catch (error) {
            if (error.status === 401 && !isAuthenticated) {
                navigate("/login");
            } else {
                setProductError(error.message || "Unable to add item. Please try again.");
            }
        }
    };

    const addToWishlist = async (product) => {
        setProductError("");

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
            if (error.response?.status === 401 && !isAuthenticated) {
                goToLogin();
            } else {
                setProductError(error.response?.data?.message || "Unable to update wishlist.");
            }
        }
    };

    const updateProductRating = async (productId, rating) => {
        setProductError("");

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
            if (error.response?.status === 401 && !isAuthenticated) {
                goToLogin();
            } else {
                setProductError(error.response?.data?.message || "Unable to save rating.");
            }
        }
    };

    useEffect(() => {
        async function datacategories() {
            const { data } = await axios.get(
                "https://dummyjson.com/products/category-list"
            );
            setCategorylist(data);
        }
        datacategories();
    }, []);

    useEffect(() => {
        async function loadUserProductData() {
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
        }

        loadUserProductData();
    }, []);

    useEffect(() => {
        async function threeapi() {
            let endpoint;

            if (category) {
                endpoint = `https://dummyjson.com/products/category/${category}`;
            } else if (search) {
                endpoint = `https://dummyjson.com/products/search?q=${search}`;
            } else {
                endpoint = "https://dummyjson.com/products";
            }

            const { data } = await axios.get(endpoint);
            const allproducts = data.products || [];

            setBtns(allproducts.length);
            setProducts(allproducts.slice((page - 1) * PER_PAGE, page * PER_PAGE));
        }

        threeapi();
    }, [category, search, page]);

    const viewButtons = Math.ceil(btns / PER_PAGE);

    return (
        <>
            <div className="filter-bar">
                <div className="search-box">
                    <span className="search-icon">Search</span>
                    <input
                        type="text"
                        onChange={(e) => {
                            setSearch(e.target.value);
                            setCategory("");
                            setPage(1);
                        }}
                    />
                </div>

                <select
                    className="category-select"
                    value={category}
                    onChange={(e) => {
                        const val = e.target.value;
                        if (val) {
                            setSearchParams({ category: val });
                        } else {
                            setSearchParams({});
                        }
                        setSearch("");
                        setPage(1);
                    }}
                >
                    <option value="">ALL CATEGORIES</option>
                    {categorylist.map((item) => (
                        <option value={item} key={item}>
                            {item}
                        </option>
                    ))}
                </select>
            </div>

            {productError && <p className="product-list-error">{productError}</p>}

            <div className="product-container">
                {products.map((item) => (
                    <ProductCard
                        key={item.id}
                        product={item}
                        showAddToCart={false}
                        showWishlist={true}
                        showBrand={true}
                        showDescription={true}
                        showRatingInput={true}
                        isWishlisted={wishlistIds.includes(item.id)}
                        userRating={productRatings[item.id] || 0}
                        onAddToWishlist={addToWishlist}
                        onUpdateRating={updateProductRating}
                    />
                ))}
            </div>

            <div className="pagination">
                {viewButtons > 0 &&
                    Array.from({ length: viewButtons }, (_, i) => i + 1).map((btn) => (
                        <button
                            key={btn}
                            onClick={() => setPage(btn)}
                            className={page === btn ? "active" : ""}
                        >
                            {btn}
                        </button>
                    ))}
            </div>
        </>
    );
};

export default Productlist;
