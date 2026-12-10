import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/components/Cart/CartContext";

export default function CartPage() {
    const { cart, removeFromCart, updateQuantity } = useCart();

    const totalItems = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    const totalPrice = cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    return (
        <main className="cart-page">
            <div className="cart-container">

                <h1 className="cart-heading">Shopping Cart</h1>

                {cart.length === 0 ? (
                    <div className="empty-cart">
                        <h2>Your cart is empty!</h2>
                        <p>Looks like you haven&apos;t added anything yet.</p>

                        <Link href="/products" className="continue-shopping">
                            Continue Shopping
                        </Link>
                    </div>
                ) : (
                    <div className="cart-content">

                        <section className="cart-items">

                            {cart.map((item) => (
                                <div className="cart-item" key={item.id}>

                                    <div className="cart-item-image">
                                        <Image
                                            src={item.image}
                                            alt={item.title}
                                            width={120}
                                            height={120}
                                        />
                                    </div>

                                    <div className="cart-item-details">

                                        <p className="cart-item-category">
                                            {item.category}
                                        </p>

                                        <h3>{item.title}</h3>

                                        <p className="cart-item-price">
                                            ${item.price.toFixed(2)}
                                        </p>

                                        <div className="cart-quantity">

                                            <button
                                                type="button"
                                                onClick={() => {
                                                    if (item.quantity > 1) {
                                                        updateQuantity(
                                                            item.id,
                                                            item.quantity - 1
                                                        );
                                                    } else {
                                                        removeFromCart(item.id);
                                                    }
                                                }}
                                            >
                                                -
                                            </button>

                                            <span>{item.quantity}</span>

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    updateQuantity(
                                                        item.id,
                                                        item.quantity + 1
                                                    )
                                                }
                                            >
                                                +
                                            </button>

                                        </div>

                                        <button
                                            type="button"
                                            className="remove-item"
                                            onClick={() => removeFromCart(item.id)}
                                        >
                                            Remove
                                        </button>

                                    </div>

                                    <strong className="cart-item-total">
                                        ${(
                                            item.price * item.quantity
                                        ).toFixed(2)}
                                    </strong>

                                </div>
                            ))}

                        </section>

                        <section className="cart-summary">

                            <h2>Order Summary</h2>

                            <div>
                                <span>Total Items</span>
                                <span>{totalItems}</span>
                            </div>

                            <div>
                                <span>Subtotal</span>
                                <span>${totalPrice.toFixed(2)}</span>
                            </div>

                            <div>
                                <span>Shipping</span>
                                <span>Free</span>
                            </div>

                            <div className="cart-grand-total">
                                <span>Total</span>
                                <span>${totalPrice.toFixed(2)}</span>
                            </div>

                            <Link
                                href="/payment?type=cart"
                                className="checkout-button"
                            >
                                Proceed to Payment
                            </Link>

                            <Link
                                href="/products"
                                className="continue-shopping-link"
                            >
                                Continue Shopping
                            </Link>

                        </section>

                    </div>
                )}

            </div>
        </main>
    );
}