import { useState } from "react";
import { Link } from "react-router-dom";

function Survey() {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
    };

    return (
        <section className="section-padding">
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-lg-7">
                        <div className="card shadow-sm p-4">
                            {!submitted ? (
                                <>
                                    <h2 className="fw-bold mb-3">
                                        How was your GameHub experience?
                                    </h2>

                                    <p className="text-muted">
                                        Your opinion helps us improve the store and make shopping easier for players like you.
                                    </p>

                                    <form onSubmit={handleSubmit}>
                                        <div className="mb-3">
                                            <label className="form-label">
                                                Overall experience
                                            </label>

                                            <select className="form-select" required>
                                                <option value="">Choose an option</option>
                                                <option>Excellent</option>
                                                <option>Good</option>
                                                <option>Average</option>
                                                <option>Poor</option>
                                            </select>
                                        </div>

                                        <div className="mb-3">
                                            <label className="form-label">
                                                What did you like the most?
                                            </label>

                                            <input
                                                className="form-control"
                                                type="text"
                                                placeholder="Example: filters, checkout, design..."
                                            />
                                        </div>

                                        <div className="mb-3">
                                            <label className="form-label">
                                                Suggestions
                                            </label>

                                            <textarea
                                                className="form-control"
                                                rows="4"
                                                placeholder="Tell us how we can improve your experience."
                                            ></textarea>
                                        </div>

                                        <button className="btn home-primary-btn w-100">
                                            Submit Feedback
                                        </button>
                                    </form>
                                </>
                            ) : (
                                <div className="text-center">
                                    <h2 className="text-success fw-bold">
                                        Thank you for your feedback!
                                    </h2>

                                    <p className="text-muted">
                                        Your response helps GameHub Store create a better shopping experience.
                                    </p>

                                    <Link to="/" className="btn home-primary-btn w-100">
                                        Return Home
                                    </Link>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Survey;