import { createContext, useContext, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
    const [cartItems, setCartItems] = useState([]);

    const addToCart = (game) => {
        const existingItem = cartItems.find((item) => item.id === game.id);

        if (existingItem) {
            setCartItems(
                cartItems.map((item) =>
                    item.id === game.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                )
            );
        } else {
            setCartItems([...cartItems, { ...game, quantity: 1 }]);
        }
    };

    const removeFromCart = (gameId) => {
        setCartItems(cartItems.filter((item) => item.id !== gameId));
    };

    const increaseQuantity = (gameId) => {
        setCartItems(
            cartItems.map((item) =>
                item.id === gameId
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            )
        );
    };

    const decreaseQuantity = (gameId) => {
        setCartItems(
            cartItems
                .map((item) =>
                    item.id === gameId
                        ? { ...item, quantity: item.quantity - 1 }
                        : item
                )
                .filter((item) => item.quantity > 0)
        );
    };

    const clearCart = () => {
        setCartItems([]);
    };

    const cartCount = cartItems.reduce(
        (total, item) => total + item.quantity,
        0
    );

    const cartTotal = cartItems.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    return (
        <CartContext.Provider
            value={{
                cartItems,
                addToCart,
                removeFromCart,
                increaseQuantity,
                decreaseQuantity,
                clearCart,
                cartCount,
                cartTotal
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    return useContext(CartContext);
}