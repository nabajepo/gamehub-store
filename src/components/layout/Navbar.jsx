import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";

function Navbar() {
    const { cartCount } = useCart();

    return (
        <nav className="navbar navbar-expand-lg gamehub-navbar">
            <div className="container-fluid px-5">
                <Link className="navbar-brand fw-bold text-white" to="/">
                    🎮 GameHub <span>Store</span>
                </Link>

                <button
                    className="navbar-toggler bg-light"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarNav"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav ms-auto gap-3">
                        <li className="nav-item">
                            <Link className="nav-link text-white" to="/">Home</Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link text-white" to="/games">Games</Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link text-white" to="/cart">
                                Cart ({cartCount})
                            </Link>
                        </li>

                        <li className="nav-item">
                            <Link className="nav-link text-white" to="/survey">Survey</Link>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;