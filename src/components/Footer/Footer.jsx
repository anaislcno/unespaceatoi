import "./footer.scss";
import { Tiktok, Instagram } from "@thesvg/react";

function Footer() {
  return (
    <footer className="footer">
      <p className="footer__invit">On en parle ?</p>
      <button className="button--secondary"><a href="/contact" rel="noopener noreferrer">Me contacter</a></button>
      <div className="footer__socials">
        <a
          href="https://www.tiktok.com/@un_espaceatoi"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Tiktok variant="mono" />
        </a>
        <a
          href="https://www.instagram.com/un_espaceatoi/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Instagram variant="mono" />
        </a>
      </div>
      <div className="footer__mentions">
        <a href="" target="_blank" rel="noopener noreferrer">
          Politique de confidentialité
        </a>
        <a href="" target="_blank" rel="noopener noreferrer">
          Accessibilité : non conforme
        </a>
        <a href="" target="_blank" rel="noopener noreferrer">
          Mentions légales
        </a>
      </div>
    </footer>
  );
}

export default Footer;
