import { useState } from "react";
import { useCart } from "../../context/CartContext";

function GameCard({ game }) {
    const { addToCart } = useCart();
    const [added, setAdded] = useState(false);

    const handleAddToCart = () => {
        addToCart(game);
        setAdded(true);

        setTimeout(() => {
            setAdded(false);
        }, 1500);
    };

    return (
        <div className="game-card">
            <div className="game-card-image-wrapper">
                <img
                    src={game.image}
                    alt={game.title}
                    className="game-card-image"
                />
            </div>

            <div className="game-card-body">
                <h5>{game.title}</h5>

                <p className="game-card-meta">
                    {game.platform} • {game.genre}
                </p>

                <p className="game-card-mode">
                    {game.mode}
                </p>

                <div className="d-flex justify-content-between align-items-center mb-3">
                    <span className="game-card-rating">
                        ⭐ {game.rating}
                    </span>

                    <span className="game-card-price">
                        {game.price === 0 ? "Free" : `$${game.price}`}
                    </span>
                </div>

                <button
                    className={
                        added
                            ? "btn btn-success w-100"
                            : "btn home-primary-btn w-100"
                    }
                    onClick={handleAddToCart}
                >
                    {added ? "Added ✓" : "Add to Cart"}
                </button>
            </div>
        </div>
    );
}

export default GameCard;