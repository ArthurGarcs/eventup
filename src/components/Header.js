import { useState } from "react";
import { NavLink } from "react-router-dom";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  function closeMenu() {
    setIsOpen(false);
  }

  return (
    <header className="header">
      <div className="container header__content">
        <div className="brand">EventUp</div>

        <button
          type="button"
          className="nav-toggle"
          aria-label="Abrir menu"
          onClick={() => setIsOpen((prev) => !prev)}
        >
          Menu
        </button>

        <nav className={isOpen ? "nav nav--open" : "nav"}>
          <NavLink
            to="/"
            end
            onClick={closeMenu}
            className={({ isActive }) =>
              isActive ? "nav__link nav__link--active" : "nav__link"
            }
          >
            Eventos
          </NavLink>

          <NavLink
            to="/eventos/novo"
            onClick={closeMenu}
            className={({ isActive }) =>
              isActive ? "nav__link nav__link--active" : "nav__link"
            }
          >
            Cadastrar
          </NavLink>

          <a href="/backlog.html" className="nav__link" onClick={closeMenu}>
            Backlog
          </a>
        </nav>
      </div>
    </header>
  );
}
