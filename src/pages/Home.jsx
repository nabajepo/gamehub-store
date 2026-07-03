import { Link } from "react-router-dom";

import heroBanner from "../assets/images/home/hero-banner.png";
import instantAccess from "../assets/images/home/instant-access.png";
import smartFilters from "../assets/images/home/smart-filters.png";
import checkoutImage from "../assets/images/home/checkout.png";
import feedbackImage from "../assets/images/home/feedback.png";
import featuredGames from "../assets/images/home/featured-games.png";

function Home() {
    const features = [
        {
            title: "Instant Access",
            text: "Buy digital games and start playing quickly.",
            image: instantAccess,
            icon: "⚡"
        },
        {
            title: "Smart Filters",
            text: "Find games by platform, genre, price, and mode.",
            image: smartFilters,
            icon: "🔎"
        },
        {
            title: "Simple Checkout",
            text: "Follow a clear step-by-step purchase process.",
            image: checkoutImage,
            icon: "🛒"
        },
        {
            title: "Your Opinion Matters",
            text: "Help us improve by sharing your experience.",
            image: feedbackImage,
            icon: "💬"
        }
    ];

    return (
        <>
            <section
                className="home-hero"
                style={{ backgroundImage: `url(${heroBanner})` }}
            >
                <div className="home-container">
                    <div className="home-hero-content">
                        <span className="home-badge">
                            Summer Sale - Up to 70% OFF
                        </span>

                        <h1>
                            The Best Place to Buy <span>Digital Games</span>
                        </h1>

                        <p>
                            Discover top-rated games, compare platforms, filter by
                            genre, and purchase your next adventure in just a few steps.
                        </p>

                        <div className="d-flex gap-3 flex-wrap">
                            <Link to="/games" className="btn home-primary-btn">
                                Shop Now
                            </Link>

                            <Link to="/survey" className="btn home-outline-btn">
                                Share Feedback
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <section className="home-features-section">
                <div className="home-container">
                    <div className="home-features-grid">
                        {features.map((feature) => (
                            <div className="home-feature-card" key={feature.title}>
                                <img
                                    src={feature.image}
                                    alt={feature.title}
                                    className="home-feature-image"
                                />

                                <div className="home-feature-overlay">
                                    <div className="home-feature-icon">
                                        {feature.icon}
                                    </div>

                                    <div>
                                        <h5>{feature.title}</h5>
                                        <p>{feature.text}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section
                className="home-featured-banner"
                style={{ backgroundImage: `url(${featuredGames})` }}
            >
                <div className="home-container">
                    <div className="home-featured-content">
                        <h2>
                            Ready to discover your next <span>favorite game?</span>
                        </h2>

                        <p>
                            Explore our catalog and use filters to quickly find the perfect match.
                        </p>

                        <Link to="/games" className="btn home-primary-btn">
                            Browse Games
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
}

export default Home;