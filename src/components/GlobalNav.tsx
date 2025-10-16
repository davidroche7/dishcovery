import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useSession } from "@agents/session";
import "./GlobalNav.css";

const GlobalNav = () => {
  const [elevated, setElevated] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const { isAuthenticated, user, logout } = useSession();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => {
      setElevated(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLogout = () => {
    logout();
    setShowUserMenu(false);
    navigate("/");
  };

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

        {isAuthenticated ? (
          <div className="global-nav__user-menu">
            <button
              className="global-nav__user-button"
              onClick={() => setShowUserMenu(!showUserMenu)}
              aria-label="User menu"
            >
              {user?.username.slice(0, 2).toUpperCase()}
            </button>
            {showUserMenu && (
              <div className="global-nav__dropdown">
                <Link
                  to="/passport"
                  className="global-nav__dropdown-link"
                  onClick={() => setShowUserMenu(false)}
                >
                  My Passport
                </Link>
                <Link
                  to="/contribute"
                  className="global-nav__dropdown-link"
                  onClick={() => setShowUserMenu(false)}
                >
                  Contribute Dish
                </Link>
                <Link
                  to="/contributions"
                  className="global-nav__dropdown-link"
                  onClick={() => setShowUserMenu(false)}
                >
                  My Contributions
                </Link>
                <Link
                  to="/account"
                  className="global-nav__dropdown-link"
                  onClick={() => setShowUserMenu(false)}
                >
                  Account
                </Link>
                <button
                  className="global-nav__dropdown-button"
                  onClick={handleLogout}
                >
                  Log out
                </button>
              </div>
            )}
          </div>
        ) : (
          <Link to="/auth/login" className="global-nav__link global-nav__link--cta">
            Log in
          </Link>
        )}
      </nav>
    </header>
  );
};

export default GlobalNav;
