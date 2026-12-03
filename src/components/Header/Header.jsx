import { NavLink } from "react-router";
import "./header.scss";

function Header() {
  return (
    <header>
      <div className="logo"><a href="/">un espace à toi</a></div>
      <nav>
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
