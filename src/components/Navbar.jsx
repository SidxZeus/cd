
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        <Link to="/">MyWebsite</Link>
      </div>

      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/cards">Cards</Link></li>
      </ul>

      <Link to="/login" className="nav-btn">
        Login
      </Link>
    </nav>
  );
}

export default Navbar;
