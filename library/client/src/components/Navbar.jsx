
import { Link } from "react-router-dom";
import { useReadingList } from "../context/ReadingListContext";

function Navbar() {
  const { count } = useReadingList();

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        Library Management System
      </Link>

      <div className="navbar-links">
        <Link to="/">Home</Link>

        <Link to="/reading-list">
          Reading List ({count})
        </Link>

        <Link to="/login">Login</Link>

        <Link to="/register">Register</Link>
      </div>
    </nav>
  );
}

export default Navbar;
