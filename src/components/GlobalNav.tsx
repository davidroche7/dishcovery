import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import "./GlobalNav.css";

const GlobalNav = () => {
  const [elevated, setElevated] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setElevated(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={elevated ? "global-nav global-nav--scrolled" : "global-nav"}>
      <div className="global-nav__logo">
        <span aria-hidden="true">🍽️</span>
        <span>Dishcovery</span>
      </div>
      <nav aria-label="Primary" className="global-nav__links">
        <Link to="/" className="global-nav__link">
          Discover
        </Link>
        <Link to="/about" className="global-nav__link global-nav__link--ghost">
          About
        </Link>
        <Link to="/contact" className="global-nav__link global-nav__link--ghost">
          Contact
        </Link>
      </nav>
    </header>
  );
};

export default GlobalNav;
