import { Link } from "react-router-dom";
import "./NavBar.css";

const NavBar = ({ isShekel, toggleCurrency }) => {
  return (
    <nav className="navbar">
     <div className="nav-links">
      <ul>
        <li>
          <Link to="/donations">לתרומה לחץ כאן❤️</Link>
        </li>
        <li>
          <Link to="/list">רשימת תרומות</Link>
        </li>
      </ul>
      </div>
          <button className="currency-toggle" onClick={toggleCurrency}>
        {isShekel ? "₪ שקל" : "$ דולר"}
      </button>
    </nav>
  );
};

export default NavBar;
