import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSnowflake, faBars, faTimes, } from "@fortawesome/free-solid-svg-icons";
import { useEffect, useState } from "react";
import "../styles/Navbar.css";

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 80) {
        setScrolled(true); 
      } else {
        setScrolled(false); 
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
    }, []); 

    const closeMenu = () => {
    setMenuOpen(false);
    };


  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="logo">
        <a href="#home">
         <FontAwesomeIcon
          icon={faSnowflake}
          style={{ color: "#c92a2a", marginRight: "8px" }}
        />ICEART
        </a>
      </div>

      <div className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
        <FontAwesomeIcon icon={menuOpen ? faTimes : faBars} />
      </div>

      <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
        <li><a href="#about" onClick={closeMenu}>ABOUT</a></li>
        <li><a href="#disciplines" onClick={closeMenu}>DISCIPLINES</a></li>
        <li><a href="#gear" onClick={closeMenu}>GEAR</a></li>
        <li><a href="#gallery" onClick={closeMenu}>GALLERY</a></li>
        <li><a href="#contact" onClick={closeMenu}>CONTACT</a></li>
      </ul>
    </nav>
  );
}

export default Navbar;
