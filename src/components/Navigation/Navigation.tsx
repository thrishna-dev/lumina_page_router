import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/router";
import { useCart } from "@/components/Cart/CartContext";
import { ProductService } from "@/services/products-services";

type Product = {
    id: number;
    title: string;
    price: number;
    image: string;
    category: string;
    description: string;
    rating?: {
        rate: number;
        count: number;
    };
};

const categories = [
    "beauty",
    "fragrances",
    "furniture",
    "groceries",
    "home-decoration",
    "kitchen-accessories",
    "laptops",
    "mens-shirts",
    "mens-shoes",
    "mens-watches",
    "mobile-accessories",
    "motorcycle",
    "skin-care",
    "smartphones",
    "sports-accessories",
    "sunglasses",
    "tablets",
    "tops",
    "vehicle",
    "womens-bags",
    "womens-dresses",
    "womens-jewellery",
    "womens-shoes",
    "womens-watches",
];

function formatCategory(category: string) {
    return category
        .split("-")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
}

export default function Navigation() {
    const { pathname } = useRouter();
    const { cart } = useCart();

    const [searchText, setSearchText] = useState("");
    const [products, setProducts] = useState<Product[]>([]);
    const [showSuggestions, setShowSuggestions] = useState(false);

    const searchRef = useRef<HTMLDivElement>(null);

    const cartCount = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    // Load products
    useEffect(() => {
        async function loadProducts() {
            const data = await ProductService.getProducts();
            setProducts(data);
        }

        loadProducts();
    }, []);

    // Filter products based on search text
    const suggestions = searchText.trim() === ""
        ? []
        : products.filter((product) =>
            product.title.toLowerCase().includes(searchText.toLowerCase())
        ).slice(0, 6);

    // Close suggestions when clicking outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (
                searchRef.current &&
                !searchRef.current.contains(event.target as Node)
            ) {
                setShowSuggestions(false);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    return (
        <nav className="lumina-navbar">

            <Link href="/" className="lumina-logo">
                Lumina<span>.</span>
            </Link>

            <div className="lumina-nav-links">

                <Link
                    href="/"
                    className={`nav-link ${pathname === "/" ? "active" : ""}`}
                >
                    Home
                </Link>

                <Link
                    href="/about"
                    className={`nav-link ${pathname === "/about" ? "active" : ""}`}
                >
                    About
                </Link>

                <Link
                    href="/contact"
                    className={`nav-link ${pathname === "/contact" ? "active" : ""}`}
                >
                    Contact
                </Link>

                <Link
                    href="/products"
                    className={`nav-link ${
                        pathname.startsWith("/products") ? "active" : ""
                    }`}
                >
                    Products
                </Link>

                <div className="category-dropdown">
                    <button
                        type="button"
                        className={`nav-link category-button ${
                            pathname.startsWith("/category") ? "active" : ""
                        }`}
                    >
                        Categories ▾
                    </button>

                    <div className="category-dropdown-menu">
                        {categories.map((category) => (
                            <Link
                                href={`/category/${category}`}
                                key={category}
                                className="category-dropdown-link"
                            >
                                {formatCategory(category)}
                            </Link>
                        ))}
                    </div>
                </div>

            </div>

            {/* Search Bar */}
            <div className="lumina-search-container" ref={searchRef}>

                <form
                    className="lumina-search"
                    onSubmit={(event) => event.preventDefault()}
                >
                    <input
                        type="text"
                        placeholder="Search products..."
                        value={searchText}
                        onChange={(event) => {
                            setSearchText(event.target.value);
                            setShowSuggestions(true);
                        }}
                        onFocus={() => setShowSuggestions(true)}
                    />

                    <button type="submit">
                        Search
                    </button>
                </form>

                {/* Search Suggestions */}
                {showSuggestions && searchText.trim() !== "" && (
                    <div className="search-suggestions">

                        {suggestions.length > 0 ? (
                            suggestions.map((product) => (
                                <Link
                                    href={`/products/${product.id}`}
                                    key={product.id}
                                    className="search-suggestion-item"
                                    onClick={() => {
                                        setSearchText("");
                                        setShowSuggestions(false);
                                    }}
                                >
                                    <Image
                                        src={product.image}
                                        alt={product.title}
                                        width={50}
                                        height={50}
                                    />

                                    <div className="suggestion-details">
                                        <p>{product.title}</p>
                                        <span>${product.price.toFixed(2)}</span>
                                    </div>
                                </Link>
                            ))
                        ) : (
                            <p className="no-search-results">
                                {products.length === 0
                                    ? "Loading products..."
                                    : "No products found."}
                            </p>
                        )}

                    </div>
                )}

            </div>

            {/* Cart */}
            <Link
                href="/cart"
                className={`navbar-cart ${
                    pathname === "/cart" ? "active" : ""
                }`}
                aria-label={`Shopping cart, ${cartCount} items`}
            >
                <span className="cart-icon">🛒</span>
                <span className="cart-count">{cartCount}</span>
            </Link>

        </nav>
    );
}