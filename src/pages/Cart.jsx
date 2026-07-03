import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Cart() {
    const {
        cartItems,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
        cartTotal,
        clearCart
    } = useCart();

    return (
        <section className="section-padding">
            <div className="container">
                <h2 className="fw-bold mb-4">Shopping Cart</h2>

                {cartItems.length === 0 ? (
                    <div className="alert alert-info">
                        Your cart is currently empty.
                    </div>
                ) : (
                    <>
                        <div className="table-responsive">
                            <table className="table align-middle">
                                <thead>
                                    <tr>
                                        <th>Game</th>
                                        <th>Platform</th>
                                        <th>Price</th>
                                        <th>Quantity</th>
                                        <th>Total</th>
                                        <th></th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {cartItems.map((item) => (
                                        <tr key={item.id}>
                                            <td>
                                                <div className="d-flex align-items-center gap-3">
                                                    <img
                                                        src={item.image}
                                                        alt={item.title}
                                                        className="cart-game-image"
                                                    />
                                                    <span>{item.title}</span>
                                                </div>
                                            </td>

                                            <td>{item.platform}</td>
                                            <td>${item.price}</td>

                                            <td>
                                                <div className="d-flex align-items-center gap-2">
                                                    <button
                                                        className="btn btn-outline-secondary btn-sm"
                                                        onClick={() => decreaseQuantity(item.id)}
                                                    >
                                                        −
                                                    </button>

                                                    <span>{item.quantity}</span>

                                                    <button
                                                        className="btn btn-outline-secondary btn-sm"
                                                        onClick={() => increaseQuantity(item.id)}
                                                    >
                                                        +
                                                    </button>
                                                </div>
                                            </td>

                                            <td>${(item.price * item.quantity).toFixed(2)}</td>

                                            <td>
                                                <button
                                                    className="btn btn-danger btn-sm"
                                                    onClick={() => removeFromCart(item.id)}
                                                >
                                                    Remove
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        <div className="text-end">
                            <h3 className="mb-3">
                                Total : ${cartTotal.toFixed(2)}
                            </h3>

                            <div className="d-flex justify-content-end gap-3">
                                <button
                                    className="btn btn-outline-danger cart-action-btn"
                                    onClick={clearCart}
                                >
                                    Clear Cart
                                </button>

                                <Link to="/checkout" className="btn btn-primary-custom cart-action-btn">
                                    Proceed to Checkout
                                </Link>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </section>
    );
}

export default Cart;