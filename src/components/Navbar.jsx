import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import "../styles/navbar.css";
import moonIcon from "../assets/icons/moon.svg";
import sunIcon from "../assets/icons/sun.svg";

export default function Navbar() {

  const navigate = useNavigate();
  const [active, setActive] = useState("home");
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "light";
  });
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    document.body.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    const handleScrollNavbar = () => {
      if (window.scrollY > 10) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScrollNavbar);

    return () => window.removeEventListener("scroll", handleScrollNavbar);
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll("section");
    const handleScroll = () => {
      let current = "home";
      sections.forEach((section) => {
        const sectionTop = section.offsetTop - 150;
        if (window.scrollY >= sectionTop) {
          current = section.id;
        }
      });
      setActive(current);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (

    <nav className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>
      <div className="nav-name">Mona</div>

      <button
        className="menu-btn"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </button>

      <div className={`nav-links ${menuOpen ? "open" : ""}`}>
      <Link
  to="/"
  className={active === "home" ? "active" : ""}
  onClick={() => {
    setActive("home");
    setMenuOpen(false);
    setTimeout(() => {
      document.getElementById("home")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  }}
>
  Home
</Link>

<Link
  to="/"
  className={active === "about" ? "active" : ""}
  onClick={() => {
    setActive("about");
    setMenuOpen(false);
    setTimeout(() => {
      document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  }}
>
  About me
</Link>

<Link
  to="/"
  className={active === "education" ? "active" : ""}
  onClick={() => {
    setActive("education");
    setMenuOpen(false);
    setTimeout(() => {
      document.getElementById("education")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  }}
>
  Education
</Link>

<Link
  to="/"
  className={active === "projects" ? "active" : ""}
  onClick={() => {
    setActive("projects");
    setMenuOpen(false);
    setTimeout(() => {
      document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  }}
>
  Projects
</Link>

<Link
  to="/"
  className={active === "contact" ? "active" : ""}
  onClick={() => {
    setActive("contact");
    setMenuOpen(false);
    setTimeout(() => {
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  }}
>
  Contact
</Link>

      </div>

      <button
        className="theme-btn"
        onClick={() => setTheme(theme === "light" ? "dark" : "light")}
      >
        <img
          src={theme === "light" ? moonIcon : sunIcon}
          alt="theme toggle"
        />
      </button>
    </nav>
  );
}