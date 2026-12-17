import "./trauma.scss";
import coquelicot from "../../assets/coquelicot.png";
import rusty from "../../assets/rusty-flower.png";

function Trauma() {
  return (
    <div className="trauma">
      <div className="trauma__intro">
        <div>
          <p>
            <i>Les traumatismes</i>
          </p>
          <h1>Quand le passé continue de vivre dans le présent</h1>
        </div>
        <img src={coquelicot} aria-hidden="true" />
      </div>
      <div className="trauma__explanation">
        <h2>Qu’est-ce qu’un traumatisme psychique ?</h2>
        <p>
          Un traumatisme ne se définit pas uniquement par la gravité apparente
          d'un événement. Il dépend également des ressources dont nous
          disposions au moment de le traverser (notre environnement, notre
          histoire, et surtout le soutien que nous avons pu recevoir).
          Lorsqu'une expérience dépasse nos capacités à y faire face, notre
          organisme peut mobiliser différents mécanismes de protection pour nous
          permettre de survivre. Cependant, même lorsque le danger n'est plus
          présent, ces mécanismes peuvent continuer à influencer notre manière
          de penser, de ressentir, d'habiter notre corps et d'entrer en relation
          avec les autres.
        </p>
        <p>Un traumatisme peut notamment survenir à la suite :</p>
        <ul>
          <li>De violences physiques ou sexuelles.</li>
          <li>D'un accident grave.</li>
          <li>D'une agression.</li>
          <li>D'une catastrophe naturelle.</li>
          <li>D'une expérience médicale traumatique.</li>
          <li>De certaines pertes brutales ou violentes.</li>
          <li>
            D'une situation ayant profondément menacé notre intégrité ou notre
            sécurité.
          </li>
        </ul>
        <p>
          Certaines personnes développent alors un trouble de stress
          post-traumatique (TSPT), qui peut notamment se manifester par des
          souvenirs intrusifs, des cauchemars, des conduites d'évitement, une
          hypervigilance ou des modifications importantes de l'humeur.
        </p>
      </div>
      <div className="trauma__explanation">
        <h2>Qu'est-ce qu'un traumatisme complexe ?</h2>
        <p>
          Tous les traumatismes ne sont pas liés à un événement unique et
          identifiable. Parfois, ce qui nous a profondément marqué.e.s, c'est un
          environnement dans lequel nous avons dû apprendre à survivre
          émotionnellement pendant plusieurs années.
        </p>
        <p>
          Grandir auprès de figures parentales imprévisibles, devoir constamment
          anticiper les réactions des adultes, être responsable de leurs
          émotions, ne jamais pouvoir exprimer ses besoins ou ne pas recevoir
          suffisamment de sécurité affective sont autant d'expériences
          susceptibles de laisser des traces durables.
        </p>
        <p>Les traumatismes complexes peuvent notamment être associés à :</p>
        <ul>
          <li>
            Des violences physiques, psychologiques ou sexuelles répétées.
          </li>
          <li>Des expériences de négligence émotionnelle ou matérielle.</li>
          <li>Des dynamiques familiales dysfonctionnelles.</li>
          <li>Des situations de violence conjugale.</li>
          <li>Des expériences répétées de racisme et de discrimination.</li>
          <li>Des environnements religieux ou spirituels abusifs.</li>
          <li>Des expériences de guerre, d'exil ou de déplacement forcé.</li>
          <li>
            Des situations prolongées dans lesquelles il était difficile, voire
            impossible, de se protéger ou de partir.
          </li>
          <p>
            Certaines de ces expériences peuvent conduire au développement d'un
            trouble de stress post-traumatique complexe (TSPT-C), mais toutes
            les personnes ayant vécu des traumatismes répétés ne développent pas
            nécessairement ce trouble
          </p>
        </ul>
      </div>
      <div className="trauma__explanation">
        <h2>
          Comment ces blessures peuvent-elles se manifester à l'âge adulte ?
        </h2>
        <p>
          Les conséquences d'un traumatisme ne prennent pas toujours la forme de
          souvenirs douloureux ou de flashbacks. Elles peuvent aussi se
          manifester dans des aspects très ordinaires de notre quotidien :
        </p>
        <ul>
          <li>Avoir constamment peur de décevoir les autres.</li>
          <li>Se sentir responsable des émotions de son entourage.</li>
          <li>Être incapable de se reposer sans culpabiliser.</li>
          <li>Ressentir un besoin permanent de contrôle.</li>
          <li>Avoir du mal à identifier ses émotions ou ses besoins.</li>
          <li>Se sentir déconnectée / déconnecté de de son corps.</li>
          <li>Éprouver une honte profonde ou un sentiment d'insuffisance.</li>
          <li>Anticiper constamment le rejet ou l'abandon.</li>
          <li>Avoir du mal à faire confiance et à recevoir de l'aide.</li>
          <li>
            Ressentir des émotions particulièrement intenses ou, au contraire,
            ne plus rien ressentir.
          </li>
          <li>Répéter des dynamiques relationnelles douloureuses.</li>
        </ul>
        <div>
          <p>
            Ces manifestations ne sont pas spécifiques aux traumatismes et ne
            suffisent pas à établir un diagnostic. Elles peuvent néanmoins
            constituer des pistes d'exploration en thérapie.
          </p>
        </div>
      </div>
      <div className="trauma__story">
        <div>
          <h2>
            Est-ce que mon histoire est suffisamment difficile pour être
            légitime ?
          </h2>
          <p>
            Il est fréquent de minimiser ce que nous avons vécu,
            particulièrement lorsque nous avons grandi dans un environnement où
            nos émotions et nos besoins étaient régulièrement invalidés. Vous
            vous êtes peut-être déjà dit que d'autres avaient vécu pire, que vos
            parents avaient fait de leur mieux ou que vous devriez simplement
            réussir à passer à autre chose. Il est possible de reconnaître les
            difficultés traversées par les personnes qui nous ont élevées tout
            en reconnaissant les blessures que certaines de leurs attitudes ont
            laissées en nous.
          </p>
          <p className="trauma__story--highlight">
            Vous n'avez pas à prouver la gravité de votre histoire pour avoir le
            droit d'en parler.
          </p>
          <p>
            La thérapie peut vous permettre de comprendre les adaptations que
            vous avez développées, de retrouver progressivement un sentiment de
            sécurité et d'expérimenter d'autres manières d'être en relation avec
            vous-même et avec les autres.
          </p>
        </div>
        <img className="trauma__story--deco" src={rusty} aria-hidden="true" />
      </div>
    </div>
  );
}

export default Trauma;
