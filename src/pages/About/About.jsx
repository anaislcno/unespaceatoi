import "./about.scss";
import rusty from "../../assets/rusty-flower.png";

function About() {
  return (
    <div className="about">
      <section className="about__container">
        <div className="about__content">
          <p>
            <i>
              Margaux G, Psychologue clinicienne – Psychothérapie individuelle
              en ligne pour adolescents et adultes.
            </i>
          </p>
          <h1>Faire connaissance</h1>
          {/* <p>
            Nos premières relations, notre histoire familiale, les expériences
            que nous avons traversées et le monde dans lequel nous grandissons
            façonnent notre manière de nous percevoir, d'aimer, de nous protéger
            et d'entrer en relation avec les autres. Tout au long de notre vie,
            nous construisons des mécanismes qui nous permettent de survivre à
            certaines périodes et épreuves, cependant ces mêmes mécanismes
            peuvent également devenir ceux qui nous empêchent de vivre
            pleinement aujourd'hui.
          </p> */}
        </div>
        <div className="about__arch">
          {/* <img src={orchid} aria-hidden="true" /> */}
        </div>
        <img className="about__deco" src={rusty} aria-hidden="true" />
      </section>
    </div>
  );
}

export default About;
