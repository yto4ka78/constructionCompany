import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import styles from "./Navbar.module.scss";
import { isAuthenticated } from "../../utils/auth";

const Navbar = () => {
  const location = useLocation();
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    // Проверяем аутентификацию при монтировании и при изменении location
    setAuthenticated(isAuthenticated());
  }, [location]);

  const isActive = (path) => location.pathname === path;

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <Link to="/" className={styles.logo}>
          Renov & Vous
        </Link>
        <ul className={styles.navList}>
          <li>
            <Link
              to="/"
              className={`${styles.navLink} ${
                isActive("/") ? styles.active : ""
              }`}
            >
              Accueil
            </Link>
          </li>
          <li>
            <Link
              to="/services"
              className={`${styles.navLink} ${
                isActive("/services") ? styles.active : ""
              }`}
            >
              Services
            </Link>
          </li>
          <li>
            <Link
              to="/contact"
              className={`${styles.navLink} ${
                isActive("/contact") ? styles.active : ""
              }`}
            >
              Contact
            </Link>
          </li>
          {authenticated && (
            <li>
              <Link
                to="/dashboard"
                className={`${styles.navLink} ${
                  isActive("/dashboard") ? styles.active : ""
                }`}
              >
                Admin
              </Link>
            </li>
          )}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
