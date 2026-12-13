import { Link, useLocation, useNavigate } from "react-router-dom";
import { Layers } from "lucide-react";

export const PublicNavbar = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const handleScroll = (id: string) => {
        if (location.pathname === "/") {
            document.getElementById(id)?.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        } else {
            navigate("/");

            setTimeout(() => {
                document.getElementById(id)?.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }, 100);
        }
    };

    return (
        <header className="public-navbar">
            <Link to="/" className="public-logo">
                <Layers size={26} />
                <span>NEXORA</span>
            </Link>

            <nav className="public-nav">
                <button onClick={() => handleScroll("features")}>
                    Features
                </button>

                <button onClick={() => handleScroll("about")}>
                    About
                </button>

                <button onClick={() => handleScroll("how-it-works")}>
                    How it works
                </button>
            </nav>

            <div className="public-auth">
                <Link to="/login" className="public-login">
                    Login
                </Link>

                <Link to="/register" className="public-register">
                    Get Started
                </Link>
            </div>
        </header>
    );
};