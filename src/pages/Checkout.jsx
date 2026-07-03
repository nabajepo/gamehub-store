import { Link } from "react-router-dom";
import CheckoutSteps from "../components/checkout/CheckoutSteps";
import { useCart } from "../context/CartContext";

function Checkout() {
    const { cartItems, cartTotal } = useCart();

    return (
        <section className="section-padding">
            <div className="container">
                <CheckoutSteps currentStep={2} />

                <h2 className="fw-bold mb-4">Personal Information</h2>

                {cartItems.length === 0 ? (
                    <div className="alert alert-warning">
                        Your cart is empty. Please add a game before checkout.
                    </div>
                ) : (
                    <div className="row g-4">
                        <div className="col-lg-8">
                            <div className="card shadow-sm p-4">
                                <div className="row g-3">
                                    <div className="col-md-6">
                                        <label className="form-label">First Name</label>
                                        <input className="form-control" type="text" />
                                    </div>

                                    <div className="col-md-6">
                                        <label className="form-label">Last Name</label>
                                        <input className="form-control" type="text" />
                                    </div>

                                    <div className="col-12">
                                        <label className="form-label">Email</label>
                                        <input className="form-control" type="email" />
                                    </div>

                                    <div className="col-12">
                                        <label className="form-label">Billing Address</label>
                                        <input className="form-control" type="text" />
                                    </div>
                                </div>

                                <div className="d-flex justify-content-between mt-4">
                                    <Link to="/cart" className="btn btn-outline-secondary">
                                        Back to Cart
                                    </Link>

                                    <Link to="/payment" className="btn home-primary-btn">
                                        Continue to Payment
                                    </Link>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-4">
                            <div className="card shadow-sm p-4">
                                <h5 className="fw-bold">Order Summary</h5>

                                {cartItems.map((item) => (
                                    <div
                                        key={item.id}
                                        className="d-flex justify-content-between border-bottom py-2"
                                    >
                                        <span>{item.title} × {item.quantity}</span>
                                        <span>${(item.price * item.quantity).toFixed(2)}</span>
                                    </div>
                                ))}

                                <h4 className="text-end mt-3">
                                    Total: ${cartTotal.toFixed(2)}
                                </h4>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}

export default Checkout;