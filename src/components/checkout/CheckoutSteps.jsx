import { Link } from "react-router-dom";

function CheckoutSteps({ currentStep }) {
    const steps = [
        { number: 1, label: "Cart", path: "/cart" },
        { number: 2, label: "Information", path: "/checkout" },
        { number: 3, label: "Payment", path: "/payment" },
        { number: 4, label: "Confirmation", path: "/confirmation" }
    ];

    return (
        <div className="checkout-steps mb-5">
            <div className="row text-center">
                {steps.map((step) => {
                    const completed = currentStep > step.number;
                    const active = currentStep === step.number;

                    return (
                        <div className="col" key={step.number}>
                            <Link
                                to={step.path}
                                className="text-decoration-none"
                            >
                                <div
                                    className={`checkout-step-circle ${
                                        completed
                                            ? "completed"
                                            : active
                                            ? "active"
                                            : ""
                                    }`}
                                >
                                    {completed ? "✓" : step.number}
                                </div>

                                <div
                                    className={`checkout-step-label ${
                                        completed
                                            ? "completed"
                                            : active
                                            ? "active"
                                            : ""
                                    }`}
                                >
                                    {step.label}
                                </div>
                            </Link>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

export default CheckoutSteps;