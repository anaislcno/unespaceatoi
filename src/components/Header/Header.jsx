import { NavLink } from "react-router";
import "./header.scss";

function Header() {
  return (
    <header>
      <div className="logo">un espace à toi</div>
      <nav>
        <NavLink to="/" end>
          Accueil
        </NavLink>
        <NavLink to="/a-propos">À propos</NavLink>
      </nav>
    </header>
  );
}

export default Header;
