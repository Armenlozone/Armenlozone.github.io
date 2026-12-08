import { Link, NavLink } from "react-router-dom";
import { useState } from "react";
import "./Navbar.css";

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => {
        setMenuOpen(false);
    };

    return (
        <header className="navbar">

            {/* Site title */}
            <div className="navbar-title">
                <Link to="/" onClick={closeMenu}>
                    Armenlozone
                </Link>

                <p className="navbar-subtitle">
                    Independent Projects, Research and Archives
                </p>
            </div>

            {/* Mobile menu button */}
            <button
                className="mobile-menu-button"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle navigation menu"
                aria-expanded={menuOpen}
            >
                ☰
            </button>

            {/* Navigation */}
            <nav className={`navbar-links ${menuOpen ? "mobile-open" : ""}`}>

                <NavLink to="/" onClick={closeMenu} end>
                    Home
                </NavLink>

                <NavLink to="/about" onClick={closeMenu}>
                    About
                </NavLink>

            </nav>

        </header>
    );
}
