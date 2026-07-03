import { Link } from "react-router-dom";
import CheckoutSteps from "../components/checkout/CheckoutSteps";
import { useCart } from "../context/CartContext";

function Payment() {
    const { cartItems, cartTotal } = useCart();

    return (
        <section className="section-padding">
            <div className="container">
                <CheckoutSteps currentStep={3} />

                <h2 className="fw-bold mb-4">Payment Information</h2>

                {cartItems.length === 0 ? (
                    <div className="alert alert-warning">
                        Your cart is empty. Please add a game before payment.
                    </div>
                ) : (
                    <div className="row g-4">
                        <div className="col-lg-8">
                            <div className="card shadow-sm p-4">
                                <div className="row g-3">
                                    <div className="col-12">
                                        <label className="form-label">Cardholder Name</label>
                                        <input className="form-control" type="text" />
                                    </div>

                                    <div className="col-12">
                                        <label className="form-label">Card Number</label>
                                        <input
                                            className="form-control"
                                            type="text"
                                            placeholder="1234 5678 9012 3456"
                                        />
                                    </div>

                                    <div className="col-md-6">
                                        <label className="form-label">Expiry Date</label>
                                        <input
                                            className="form-control"
                                            type="text"
                                            placeholder="MM/YY"
                                        />
                                    </div>

                                    <div className="col-md-6">
                                        <label className="form-label">CVV</label>
                                        <input
                                            className="form-control"
                                            type="text"
                                            placeholder="123"
                                        />
                                    </div>
                                </div>

                                <div className="d-flex justify-content-between mt-4">
                                    <Link to="/checkout" className="btn btn-outline-secondary">
                                        Back to Information
                                    </Link>

                                    <Link to="/confirmation" className="btn home-primary-btn">
                                        Pay and Confirm Order
                                    </Link>
                                </div>
                            </div>
                        </div>

                        <div className="col-lg-4">
                            <div className="card shadow-sm p-4">
                                <h5 className="fw-bold">Payment Summary</h5>

                                <p className="text-muted">
                                    This is a prototype. No real payment will be processed.
                                </p>

                                <h4 className="text-end">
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

export default Payment;