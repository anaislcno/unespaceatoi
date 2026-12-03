import "./home.scss";
import orchid from "../../assets/artwork.jpg";
import pavot from "../../assets/pavot.png";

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
        <img src={pavot} aria-hidden="true" />
        <div>
          <h2>Se comprendre</h2>
          <p>
            Nos premières relations, notre histoire familiale, les expériences
            que nous avons traversées et le monde dans lequel nous grandissons
            façonnent notre manière de nous percevoir, d'aimer, de nous protéger
            et d'entrer en relation avec les autres. Tout au long de notre vie,
            nous construisons des mécanismes qui nous permettent de survivre à
            certaines périodes et épreuves, cependant ces mêmes mécanismes
            peuvent également devenir ceux qui nous empêchent de vivre
            pleinement aujourd'hui.
          </p>
          <p>
            Je vous propose un espace pour comprendre votre histoire, accueillir
            vos émotions, renouer avec votre corps et retrouver progressivement
            davantage de sécurité, de liberté et de confiance en vous.Un espace
            au sein duquel vous n'avez pas besoin de performer, de vous
            justifier ou de prétendre aller bien. Un espace où toutes les parts
            de vous ont leur place.
          </p>
        </div>
      </section>
      <section className="home__citation"></section>
      <section className="home__links"></section>
    </div>
  );
}

export default Home;
