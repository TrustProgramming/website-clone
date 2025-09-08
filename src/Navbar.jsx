import { useEffect, useState } from "react";
import "./Navbar.css";

function Navbar() {
  const [activeLink, setActiveLink] = useState("#home");
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClick = (link) => {
    setActiveLink(link);
  };

  return (
    <div>
      <nav className={isScrolled ? "scrolled" : ""}>
        <ul>
          <li>
            <a
              href="#home"
              className={activeLink === "#home" ? "active" : ""}
              onClick={() => handleClick("#home")}
            >
              Home
            </a>
          </li>
          <li>
            <a
              href="#about"
              className={activeLink === "#about" ? "active" : ""}
              onClick={() => handleClick("#about")}
            >
              About
            </a>
          </li>
          <li>
            <a
              href="#services"
              className={activeLink === "#services" ? "active" : ""}
              onClick={() => handleClick("#services")}
            >
              Services
            </a>
          </li>
          <li className="main-heading">
            <a href="index.html">I believe</a>
          </li>
          <li>
            <a
              href="#photography"
              className={activeLink === "#photography" ? "active" : ""}
              onClick={() => handleClick("#photography")}
            >
              Photography
            </a>
          </li>
          <li>
            <a
              href="#blog"
              className={activeLink === "#blog" ? "active" : ""}
              onClick={() => handleClick("#blog")}
            >
              Blog
            </a>
          </li>
          <li>
            <a
              href="#contact"
              className={activeLink === "#contact" ? "active" : ""}
              onClick={() => handleClick("#contact")}
            >
              Contact
            </a>
          </li>
        </ul>
      </nav>
    </div>
  );
}

export default Navbar;
