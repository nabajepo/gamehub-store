function ProductFilters({ filters, onFilterChange, onReset }) {
    return (
        <div className="card shadow-sm p-3 mb-4">
            <h5 className="fw-bold mb-3">Filter Games</h5>

            <div className="mb-3">
                <label className="form-label fw-semibold">Platform</label>
                <select
                    className="form-select"
                    value={filters.platform}
                    onChange={(e) => onFilterChange("platform", e.target.value)}
                >
                    <option value="">All platforms</option>
                    <option value="PC">PC</option>
                    <option value="PlayStation">PlayStation</option>
                    <option value="Xbox">Xbox</option>
                    <option value="Nintendo Switch">Nintendo Switch</option>
                </select>
            </div>

            <div className="mb-3">
                <label className="form-label fw-semibold">Genre</label>
                <select
                    className="form-select"
                    value={filters.genre}
                    onChange={(e) => onFilterChange("genre", e.target.value)}
                >
                    <option value="">All genres</option>
                    <option value="Action">Action</option>
                    <option value="Adventure">Adventure</option>
                    <option value="Battle Royale">Battle Royale</option>
                    <option value="Fighting">Fighting</option>
                    <option value="Horror">Horror</option>
                    <option value="Puzzle">Puzzle</option>
                    <option value="Racing">Racing</option>
                    <option value="RPG">RPG</option>
                    <option value="Sandbox">Sandbox</option>
                    <option value="Shooter">Shooter</option>
                    <option value="Simulation">Simulation</option>
                    <option value="Sports">Sports</option>
                </select>
            </div>

            <div className="mb-3">
                <label className="form-label fw-semibold">Price</label>
                <select
                    className="form-select"
                    value={filters.price}
                    onChange={(e) => onFilterChange("price", e.target.value)}
                >
                    <option value="">All prices</option>
                    <option value="free">Free</option>
                    <option value="under30">Under $30</option>
                    <option value="30to60">$30 - $60</option>
                    <option value="over60">Over $60</option>
                </select>
            </div>

            <div className="mb-3">
                <label className="form-label fw-semibold">Mode</label>
                <select
                    className="form-select"
                    value={filters.mode}
                    onChange={(e) => onFilterChange("mode", e.target.value)}
                >
                    <option value="">All modes</option>
                    <option value="Single Player">Single Player</option>
                    <option value="Multiplayer">Multiplayer</option>
                    <option value="Co-op">Co-op</option>
                </select>
            </div>

            <button
                className="btn home-primary-btn w-100"
                onClick={onReset}
            >
                Reset Filters
            </button>
        </div>
    );
}

export default ProductFilters;