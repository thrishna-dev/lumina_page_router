import { useState } from "react";
import { useCart } from "@/components/Cart/CartContext";

type CartButtonProps = {
    product: {
        id: number;
        title: string;
        price: number;
        image: string;
        category: string;
    };
};

export default function CartButton({ product }: CartButtonProps) {
    const { addToCart } = useCart();
    const [message, setMessage] = useState("");

    function handleAddToCart() {
        addToCart(product);
        setMessage("✓ Item added to cart!");

        setTimeout(() => {
            setMessage("");
        }, 2000);
    }

    return (
        <div className="cart-button-container">
            <button
                type="button"
                className="add-cart-button"
                onClick={handleAddToCart}
            >
                Add to Cart
            </button>

            {message && (
                <p className="cart-success-message">
                    {message}
                </p>
            )}
        </div>
    );
}