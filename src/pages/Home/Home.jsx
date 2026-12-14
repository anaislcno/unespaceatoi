import "./home.scss";
import orchid from "../../assets/artwork.jpg";
import pavot from "../../assets/pavot.png";
import coquelicot from "../../assets/coquelicot.png";
import bougainvillier from "../../assets/bougainvillier.png";

function Home() {
  return (
    <div className="home">
      <section className="home__container">
        <div className="home__content">
          <p>
            <i>
              Margaux G, Psychologue clinicienne – Psychothérapie individuelle
              en ligne pour adolescents et adultes.
            </i>
          </p>
          <h1 className="title title--major">
            Un espace pour se rencontrer, se comprendre et revenir à soi.
          </h1>
          <div className="home__cta">
            <button>
              <a href="/contact">Prendre contact</a>
            </button>
            <a href="/a-propos">Faire connaissance</a>
          </div>
        </div>
        <div className="home__arch">
          <img src={orchid} aria-hidden="true" />
        </div>
      </section>
      <section className="home__presentation">
        <div className="home__presentation--container">
          <img src={coquelicot} aria-hidden="true" />
          <div>
            <h2>Se comprendre</h2>
            <p>
              Nos premières relations, notre histoire familiale, les expériences
              que nous avons traversées et le monde dans lequel nous grandissons
              façonnent notre manière de nous percevoir, d'aimer, de nous
              protéger et d'entrer en relation avec les autres. Tout au long de
              notre vie, nous construisons des mécanismes qui nous permettent de
              survivre à certaines périodes et épreuves, cependant ces mêmes
              mécanismes peuvent également devenir ceux qui nous empêchent de
              vivre pleinement aujourd'hui.
            </p>
            <p>
              Je vous propose un espace pour comprendre votre histoire,
              accueillir vos émotions, renouer avec votre corps et retrouver
              progressivement davantage de sécurité, de liberté et de confiance
              en vous.Un espace au sein duquel vous n'avez pas besoin de
              performer, de vous justifier ou de prétendre aller bien. Un espace
              où toutes les parts de vous ont leur place.
            </p>
          </div>
        </div>
      </section>
      <section className="home__approach">
        <div className="home__approach--main">
          <h2>Une approche qui considère l'être humain dans sa globalité</h2>
          <p>
            Nous ne sommes pas uniquement un ensemble de pensées, de
            comportements ou de symptômes. Nous sommes aussi un corps, une
            histoire, des relations, des héritages familiaux, une culture et une
            multitude d'expériences qui nous ont façonné·es. Mon approche est
            intégrative, ce qui signifie que je ne m'inscris pas dans une seule
            méthode thérapeutique. Je mobilise différents outils et courants de
            la psychologie en fonction de votre histoire, de vos besoins et de
            votre sensibilité.
          </p>
        </div>
        <div className="home__approach--second">
          <div>
            <h3>Comprendre, mais aussi ressentir</h3>
            <p>
              Il arrive que nous comprenions intellectuellement notre histoire,
              que nous sachions parfaitement pourquoi nous réagissons d'une
              certaine manière, sans pour autant parvenir à modifier ce que nous
              ressentons. C'est notamment pour cette raison que j'accorde une
              place importante au corps et au système nerveux dans mon
              accompagnement.
            </p>
            <p>
              À travers différents exercices de respiration, d'ancrage, de
              conscience corporelle et de régulation émotionnelle, nous pouvons
              progressivement apprendre à reconnaître les signaux du corps, à
              accueillir nos émotions et à développer un sentiment de sécurité
              intérieure.
            </p>
          </div>
          <img src={bougainvillier} aria-hidden="true" />
        </div>
        <div className="home__approach--second">
          <img src={pavot} aria-hidden="true" />
          <div>
            <h3>Rencontrer les différentes parts de soi</h3>
            <p>
              Certaines parts de nous cherchent constamment à anticiper le
              danger. D'autres ont appris à satisfaire les besoins des autres, à
              tout contrôler, à se couper de leurs émotions ou à ne dépendre de
              personne.
            </p>
            <p>
              Plutôt que de chercher à faire disparaître ces parts de vous, je
              vous propose d'explorer leur histoire, leur fonction et les
              besoins qu'elles tentent de protéger. Ce travail peut notamment
              nous amener à rencontrer l'enfant que vous avez été, à reconnaître
              ses blessures et à développer une relation plus compatissante
              envers vous-même. L'objectif de la thérapie n'est pas de devenir
              une version parfaite de vous-même, mais de pouvoir vivre avec
              davantage de liberté, de conscience et de choix, sans que votre
              passé détermine systématiquement votre présent.
            </p>
          </div>
        </div>
      </section>
      <section className="home__links"></section>
    </div>
  );
}

export default Home;
