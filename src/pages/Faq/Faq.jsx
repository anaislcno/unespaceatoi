import Accordion from "../../components/Accordion/Accordion";
import "./faq.scss";
import patch from "../../assets/flower-patch.png";

function FAQ() {
  return (
    <div className="faq">
      <div className="faq__intro">
        <p>
          <i>Avant de passer le cap</i>
        </p>
        <h1>Questions fréquentes</h1>
        <p className="faq__intro--light">
          Entreprendre une thérapie peut susciter de nombreuses interrogations,
          qu'elles soient pratiques, financières ou plus personnelles. Vous
          trouverez ici quelques réponses aux questions les plus fréquentes. Si
          certaines de vos interrogations restent sans réponse, n'hésitez pas à
          me contacter.
        </p>
        <img src={patch} aria-hidden="true" />
      </div>
      <Accordion />
    </div>
  );
}

export default FAQ;
