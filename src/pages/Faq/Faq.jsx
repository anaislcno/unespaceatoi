import Accordion from "../../components/Accordion/Accordion";
import "./faq.scss";
import Patch from "../../assets/flower-patch.png"

function FAQ() {
  return (
    <div className="faq">
      <div className="faq__intro">
        <p>
          <i>Avant de passer le cap</i>
        </p>
        <h1>Questions fréquentes</h1>
        <p className="faq__intro--light">Toutes les questions sont les bienvenues</p>
        <img src={Patch} aria-hidden="true" />
      </div>
      <Accordion />
    </div>
  );
}

export default FAQ;
