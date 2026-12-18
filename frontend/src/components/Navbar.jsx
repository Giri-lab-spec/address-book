
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
    const navigate = useNavigate();

    const logout = () => {
        localStorage.removeItem("token");
        navigate("/login");
    };

    return (
        <nav className="navbar">
            <div className="navbar-logo">
                <h2>📒 Address Book</h2>
            </div>

            <div className="navbar-links">
                <Link to="/dashboard">Dashboard</Link>

                <Link to="/add">Add Contact</Link>

                <button onClick={logout}>
                    Logout
                </button>
            </div>
        </nav>
    );
}

export default Navbar;
