import Form from "../../components/Form/Form";
import Pavot from "../../assets/pavot.png";
import "./contact.scss";

function Contact() {
  return (
    <div className="contact">
      <div className="contact__intro">
        <p>
          <i>Apprendre à se connaître, avant toute chose</i>
        </p>
        <h1>Un premier contact</h1>
        <p className="contact__intro--light">
          Choisir son ou sa psychologue n'est pas toujours évident. C'est
          pourquoi je propose un premier appel gratuit et sans engagement,
          durant lequel nous pouvons échanger autour de votre demande, de vos
          attentes et de mes modalités d'accompagnement. C'est également
          l'occasion de me poser vos questions et de voir si mon approche semble
          correspondre à ce que vous recherchez.
        </p>
        <img src={Pavot} aria-hidden="true" />
      </div>
      <Form />
    </div>
  );
}

export default Contact;
