import { Link } from "react-router-dom";
import CheckoutSteps from "../components/checkout/CheckoutSteps";
import { useCart } from "../context/CartContext";

function Confirmation() {
    const { cartTotal, clearCart } = useCart();

    const handleFinish = () => {
        clearCart();
    };

    return (
        <section className="section-padding">
            <div className="container">

                <CheckoutSteps currentStep={4} />

                <div className="card shadow-sm border-0 p-5 text-center">

                    <div className="display-1 mb-3">
                        🎉
                    </div>

                    <h1 className="fw-bold text-success mb-3">
                        Thank You!
                    </h1>

                    <h4 className="mb-3">
                        Your order has been confirmed.
                    </h4>

                    <p className="lead text-muted mb-4">
                        Your digital games are now available in your GameHub library.
                    </p>

                    <h2 className="fw-bold mb-5">
                        Total Paid: ${cartTotal.toFixed(2)}
                    </h2>

                    <div className="d-flex justify-content-center gap-3 flex-wrap">

                        <Link
                            to="/survey"
                            className="btn home-primary-btn confirmation-btn"
                            onClick={handleFinish}
                        >
                            Leave Feedback
                        </Link>

                        <Link
                            to="/"
                            className="btn home-primary-btn confirmation-btn"
                            onClick={handleFinish}
                        >
                            Return Home
                        </Link>

                    </div>

                </div>

            </div>
        </section>
    );
}

export default Confirmation;