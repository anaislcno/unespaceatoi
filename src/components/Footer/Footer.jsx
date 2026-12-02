import "./footer.scss";
import { Tiktok, Instagram } from "@thesvg/react";

function Footer() {
  return (
    <footer className="footer">
      <a href="https://www.tiktok.com/@un_espaceatoi" target="_blank" rel="noopener noreferrer">
        <Tiktok variant="mono" />
      </a>
      <a href="https://www.instagram.com/un_espaceatoi/" target="_blank" rel="noopener noreferrer">
        <Instagram variant="mono" />
      </a>
    </footer>
  );
}

export default Footer;
