import "./about.scss";
import coquelicot from "../../assets/coquelicot.png";
import gamax from "../../assets/gamax.jpeg";
import bougainvillier from "../../assets/bougainvillier.png";

function About() {
  return (
    <div className="about">
      <section className="about__container">
        <div className="about__intro">
          <p>
            <i>Derrière la psychologue, il y a avant tout une personne.</i>
          </p>
          <h1>Faire connaissance</h1>
          <p className="about__intro--light">
            Je suis Margaux, psychologue clinicienne, diplômée d'un Master en
            psychologie clinique de l'Université Paris Nanterre. Depuis petite,
            je suis profondément animée par la compréhension de l'être humain,
            de ses contradictions, de sa vulnérabilité, de ses relations et de
            son incroyable capacité à se reconstruire. Au fil de mon parcours et
            de mes expériences (personnelles et professionnelles), j’ai
            développé une sensibilité particulière pour les traumatismes
            complexes, les blessures de l'attachement, les dynamiques familiales
            dysfonctionnelles…
          </p>
        </div>
        <div className="about__intro--arch">
          <img src={gamax} aria-hidden="true" />
        </div>
        <img
          className="about__intro--deco"
          src={coquelicot}
          aria-hidden="true"
        />
      </section>
      <section className="about__practice">
        <h2>Ma pratique</h2>
        <div className="about__practice--container">
          <div>
            <p>
              Ma pratique s’inscrit dans une approche intégrative de la
              psychologie. Je m’intéresse autant à notre monde intérieur, à
              notre histoire et à nos processus inconscients qu’à la manière
              dont nos expériences s’inscrivent dans notre corps, notre système
              nerveux et nos relations.
            </p>
            <img src={bougainvillier} aria-hidden="true" />
          </div>
          <p>
            Je crois également profondément que nous ne pouvons pas comprendre
            une personne indépendamment de son histoire, de sa culture, de ses
            conditions de vie et de l’environnement dans lequel elle évolue.
            C’est pourquoi j’aspire à proposer une psychologie qui ne soit pas
            uniquement centrée sur l’individu, mais qui reconnaisse également
            les dimensions collectives, sociales et politiques de la souffrance
            psychique.
          </p>
        </div>
      </section>
      <section className="about__beyond">
        <p>
          Au-delà de mon rôle de psychologue, je reste une personne qui apprend,
          qui se questionne, qui évolue et qui continue elle aussi à explorer la
          complexité de l'expérience humaine. Je ne prétends pas avoir toutes
          les réponses, ni savoir mieux que vous ce qui est juste pour votre
          vie. Mon rôle est de vous accompagner dans vos questionnements, de
          vous apporter des outils et des éclairages cliniques, mais aussi de
          créer avec vous une relation dans laquelle il devient possible de
          déposer ce qui a parfois été porté dans la solitude.
        </p>
        <p>
          Et parce que la thérapie n'a pas toujours besoin d'être grave et
          solennelle, il y a aussi de la place dans mes séances pour l'humour,
          la spontanéité, la créativité ainsi que toutes les petites joies de la
          vie <span aria-hidden="true">🫶</span>.
        </p>
      </section>
      <section className="about__values">
        <h2>Les valeurs qui encadrent ma pratique</h2>
      </section>
    </div>
  );
}

export default About;
