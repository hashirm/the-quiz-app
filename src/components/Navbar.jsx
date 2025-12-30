import { useState } from "react";
import "./navbar.css";

function Navbar() {
  const [openMenu, setOpenMenu] = useState(null);

  const toggleMenu = (menu) => {
    setOpenMenu(openMenu === menu ? null : menu);
  };

  return (
    <nav className="navbar">
      <ul className="menu">
        <li
          className="menu-item"
          onMouseEnter={() => toggleMenu("services")}
          onMouseLeave={() => setOpenMenu(null)}
        >
          Services
          {openMenu === "services" && (
            <ul className="dropdown">
              <li>Web Development</li>
              <li>UI/UX Design</li>
              <li>SEO</li>
            </ul>
          )}
        </li>

        <li
          className="menu-item"
          onMouseEnter={() => toggleMenu("products")}
          onMouseLeave={() => setOpenMenu(null)}
        >
          Products
          {openMenu === "products" && (
            <ul className="dropdown">
              <li>Analytics</li>
              <li>CRM</li>
              <li>Dashboard</li>
            </ul>
          )}
        </li>

        <li
          className="menu-item"
          onMouseEnter={() => toggleMenu("about")}
          onMouseLeave={() => setOpenMenu(null)}
        >
          About
          {openMenu === "about" && (
            <ul className="dropdown">
              <li>Company</li>
              <li>Team</li>
              <li>Careers</li>
            </ul>
          )}
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
