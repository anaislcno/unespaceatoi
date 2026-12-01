import "./home.scss";
import orchid from "../../assets/illust.jpg";

function Home() {
  return (
    <section className="home">
      <div className="home__content">
        <h1 className="title title--major">Un espace à toi</h1>
        <button>Un petit bouton</button>
      </div>
      <div className="home__arch">
        <img src={orchid} />
      </div>
    </section>
  );
}

export default Home;
