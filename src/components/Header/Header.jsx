import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router";
import { MenuGlassIcon, XGlassIcon } from "@thesvg/ui-react";
import "./header.scss";

function Header() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef(null);

  // Échap ferme le menu, et on bloque le défilement pendant qu'il est ouvert
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header>
      <div className="logo">
        <Link to="/">un espace à toi</Link>
      </div>
      <button
        ref={buttonRef}
        type="button"
        className="menu-toggle"
        aria-expanded={open}
        aria-controls="main-nav"
        aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
        onClick={() => setOpen((current) => !current)}
      >
        {open ? <XGlassIcon /> : <MenuGlassIcon />}
      </button>
      <nav
        id="main-nav"
        aria-label="Navigation principale"
        className={open ? "is-open" : ""}
        onClick={() => setOpen(false)}
      >
        <NavLink to="/" end>
          Accueil
        </NavLink>
        <NavLink to="/a-propos">À propos</NavLink>
        <NavLink to="/trauma">Trauma</NavLink>
        <NavLink to="/contact">Contact</NavLink>
        <NavLink to="/faq">FAQ</NavLink>
      </nav>
    </header>
  );
}

export default Header;
