import { useState } from "react";
import games from "../data/games";
import GameCard from "../components/product/GameCard";
import ProductFilters from "../components/filters/ProductFilters";

function Products() {
    const [filters, setFilters] = useState({
        platform: "",
        genre: "",
        price: "",
        mode: ""
    });

    const handleFilterChange = (name, value) => {
        setFilters({
            ...filters,
            [name]: value
        });
    };

    const handleReset = () => {
        setFilters({
            platform: "",
            genre: "",
            price: "",
            mode: ""
        });
    };

    const filteredGames = games.filter((game) => {
        const matchesPlatform =
            filters.platform === "" || game.platform === filters.platform;

        const matchesGenre =
            filters.genre === "" || game.genre === filters.genre;

        const matchesMode =
            filters.mode === "" || game.mode === filters.mode;

        const matchesPrice =
            filters.price === "" ||
            (filters.price === "free" && game.price === 0) ||
            (filters.price === "under30" && game.price > 0 && game.price < 30) ||
            (filters.price === "30to60" && game.price >= 30 && game.price <= 60) ||
            (filters.price === "over60" && game.price > 60);

        return matchesPlatform && matchesGenre && matchesMode && matchesPrice;
    });

    return (
        <section id="products" className="section-padding">
            <div className="container">
                <div className="text-center mb-5">
                    <h2 className="fw-bold">Browse Our Games</h2>
                    <p className="text-muted">
                        Use faceted search to quickly find the game that matches your platform, genre, budget, and play style.
                    </p>
                </div>

                <div className="row g-4">
                    <div className="col-lg-3">
                        <ProductFilters
                            filters={filters}
                            onFilterChange={handleFilterChange}
                            onReset={handleReset}
                        />
                    </div>

                    <div className="col-lg-9">
                        <div className="d-flex justify-content-between align-items-center mb-3">
                            <p className="mb-0 text-muted">
                                Showing {filteredGames.length} of {games.length} games
                            </p>
                        </div>

                        <div className="row g-4">
                            {filteredGames.length > 0 ? (
                                filteredGames.map((game) => (
                                    <div className="col-md-6 col-xl-4" key={game.id}>
                                        <GameCard game={game} />
                                    </div>
                                ))
                            ) : (
                                <div className="col-12">
                                    <div className="alert alert-warning">
                                        No games match your selected filters. Try changing or resetting your filters.
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Products;