import { useState } from "react";
import { useRouter } from "next/router";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/components/Cart/CartContext";

type Product = {
    id: number;
    title: string;
    price: number;
    image: string;
    category: string;
};

type PurchaseItem = Product & {
    quantity: number;
};

// Query values can be string | string[] | undefined in the Pages Router
function getQueryValue(value: string | string[] | undefined) {
    return Array.isArray(value) ? value[0] : value;
}

function PaymentContent() {
    const { cart, removeFromCart } = useCart();
    const router = useRouter();

    const [paymentMethod, setPaymentMethod] = useState("");

    const [isOrderPlaced, setIsOrderPlaced] = useState(false);

    const isDirectPurchase = getQueryValue(router.query.type) === "direct";

    let directProduct: Product | null = null;

    if (isDirectPurchase) {
        const productData = getQueryValue(router.query.product);

        if (productData) {
            try {
                directProduct = JSON.parse(productData) as Product;
            } catch {
                directProduct = null;
            }
        }
    }

    const purchaseItems: PurchaseItem[] = isDirectPurchase
        ? directProduct
            ? [{ ...directProduct, quantity: 1 }]
            : []
        : cart;

    const totalItems = purchaseItems.reduce<number>(
        (total, item) => total + item.quantity,
        0
    );

    const subtotal = purchaseItems.reduce<number>(
        (total, item) => total + item.price * item.quantity,
        0
    );

    const shipping: number = 0;
    const totalPrice: number = subtotal + shipping;

    function handlePayment() {
    if (purchaseItems.length === 0) {
        router.push("/products");
        return;
    }

    if (!paymentMethod) {
        return;
    }

    if (!isDirectPurchase) {
        cart.forEach((item) => {
            removeFromCart(item.id);
        });
    }

    setIsOrderPlaced(true);
}

if (isOrderPlaced) {
    return (
        <main className="order-success-page">
            <div className="order-success-container">
                <h1>Thank you for your order!</h1>

                <div className="success-message">
                    <span className="success-icon">✓</span>
                    <p>Payment completed successfully!</p>
                </div>

                <Link href="/products" className="success-home-button">
                    Continue Shopping
                </Link>
            </div>
        </main>
    );
}
    return (
        <main className="payment-page">
            <div className="payment-container">

                <h1 className="payment-heading">Checkout</h1>

                <p>Review your order and select a payment method.</p>

                <div className="payment-content">

                    {/* Order Summary */}
                    <section className="payment-summary">

                        <h2>Order Summary</h2>

                        {purchaseItems.length === 0 ? (
                            <p>No products found in your order.</p>
                        ) : (
                            <>
                                <div className="payment-products">

                                    {purchaseItems.map((item) => (
                                        <div
                                            className="payment-product"
                                            key={item.id}
                                        >
                                            <div className="payment-product-image">
                                                <Image
                                                    src={item.image}
                                                    alt={item.title}
                                                    width={90}
                                                    height={90}
                                                />
                                            </div>

                                            <div className="payment-product-details">
                                                <h3>{item.title}</h3>
                                                <p>{item.category}</p>
                                                <p>
                                                    Quantity: {item.quantity}
                                                </p>
                                                <strong>
                                                    ${(
                                                        item.price * item.quantity
                                                    ).toFixed(2)}
                                                </strong>
                                            </div>
                                        </div>
                                    ))}

                                </div>

                                <div className="payment-total-details">

                                    <div>
                                        <span>Total Items</span>
                                        <span>{totalItems}</span>
                                    </div>

                                    <div>
                                        <span>Subtotal</span>
                                        <span>${subtotal.toFixed(2)}</span>
                                    </div>

                                    <div>
                                        <span>Shipping</span>
                                        <span>Free</span>
                                    </div>

                                    <div className="payment-grand-total">
                                        <span>Total Amount</span>
                                        <span>${totalPrice.toFixed(2)}</span>
                                    </div>

                                </div>
                            </>
                        )}

                    </section>

                    {/* Payment Methods */}
                    <section className="payment-methods">

                        <h2>Payment Method</h2>

                        {["Debit Card", "Credit Card", "UPI", "Net Banking", "Cash on Delivery"].map((method) => (
                            <label
                                className="payment-option"
                                key={method}
                            >
                                <input
                                    type="radio"
                                    name="payment"
                                    value={method}
                                    checked={paymentMethod === method}
                                    onChange={(e) =>
                                        setPaymentMethod(e.target.value)
                                    }
                                />
                                {method}
                            </label>
                        ))}

                        <button
                            className="buy-now-button"
                            onClick={handlePayment}
                            disabled={
                                !paymentMethod ||
                                purchaseItems.length === 0
                            }
                        >
                            Place Order
                        </button>

                        <Link
                            href={isDirectPurchase ? "/products" : "/cart"}
                            className="back-to-cart"
                        >
                            {isDirectPurchase
                                ? "Back to Products"
                                : "Back to Cart"}
                        </Link>

                    </section>

                </div>
            </div>
        </main>
    );
}

export default function PaymentPage() {
    const { isReady } = useRouter();

    // Query params are only available once the router is ready
    if (!isReady) {
        return <main className="payment-page" />;
    }

    return <PaymentContent />;
}