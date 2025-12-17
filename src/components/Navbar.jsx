
import { Link } from "react-router-dom";

function Navbar({ toggleTheme }) {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark fixed-top px-4">
      <Link className="navbar-brand fw-bold fs-3" to="/">Mahesh</Link>

      <button className="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#nav">
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className="collapse navbar-collapse" id="nav">
        <ul className="navbar-nav ms-auto gap-4">
          <li className="nav-item"><Link className="nav-link" to="/">Home</Link></li>
          <li className="nav-item"><Link className="nav-link" to="/about">About</Link></li>
          <li className="nav-item"><Link className="nav-link" to="/services">Services</Link></li>
          <li className="nav-item"><Link className="nav-link" to="/contact">Contact</Link></li>
        </ul>

        <button onClick={toggleTheme} className="btn btn-outline-info ms-3 rounded-pill">
          🌙 / ☀️
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
