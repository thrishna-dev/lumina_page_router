import {
    createContext,
    useContext,
    useState,
    useEffect,
    startTransition,
} from "react";
import type { ReactNode } from "react";

type Product = {
    id: number;
    title: string;
    price: number;
    image: string;
    category: string;
    rating?: {
        rate: number;
        count: number;
    };
};

type CartItem = Product & {
    quantity: number;
};

type CartContextType = {
    cart: CartItem[];
    addToCart: (product: Product) => void;
    removeFromCart: (id: number) => void;
    updateQuantity: (id: number, quantity: number) => void;
};

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {

    const [cart, setCart] = useState<CartItem[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    // Load cart from localStorage
    useEffect(() => {
        const savedCart = localStorage.getItem("lumina-cart");

        startTransition(() => {
            if (savedCart) {
                try {
                    setCart(JSON.parse(savedCart) as CartItem[]);
                } catch {
                    setCart([]);
                }
            }

            setIsLoaded(true);
        });
    }, []);

    // Save cart to localStorage
    useEffect(() => {
        if (isLoaded) {
            localStorage.setItem("lumina-cart", JSON.stringify(cart));
        }
    }, [cart, isLoaded]);

    function addToCart(product: Product) {
        setCart((previousCart) => {
            const existingProduct = previousCart.find(
                (item) => item.id === product.id
            );

            if (existingProduct) {
                return previousCart.map((item) =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }

            return [
                ...previousCart,
                {
                    ...product,
                    quantity: 1,
                },
            ];
        });
    }

    function removeFromCart(id: number) {
        setCart((previousCart) =>
            previousCart.filter((item) => item.id !== id)
        );
    }

    function updateQuantity(id: number, quantity: number) {
        if (quantity < 1) {
            return;
        }

        setCart((previousCart) =>
            previousCart.map((item) =>
                item.id === id
                    ? { ...item, quantity: quantity }
                    : item
            )
        );
    }

    return (
        <CartContext.Provider
            value={{
                cart,
                addToCart,
                removeFromCart,
                updateQuantity,
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);

    if (!context) {
        throw new Error("useCart must be used inside CartProvider");
    }

    return context;
}