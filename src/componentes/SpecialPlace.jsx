import "../styles/SpecialPlace.css";

const base = import.meta.env.BASE_URL;

function SpecialPlace() {
  return (
    <section className="special-place" id="lugar-especial">
      <img
        src={`${base}fotos/marco-rosas.png`}
        className="special-place-roses"
        alt=""
        aria-hidden="true"
      />
      <div className="special-place-content">
        <span className="special-place-subtitle">
          HAY LUGARES QUE GUARDAN HISTORIAS
        </span>

        <h2>La parada del Puma.</h2>

        <div className="special-place-line"></div>

        <p>
          Quizá para los demás sea solamente una parada de bus.
          Para nosotros es mucho más.
        </p>

        <p>
          Allí nos sentamos en 2022, cuando salimos a escondidas
          por primera vez. Y allí volvimos el día en que decidimos
          comenzar algo nuevo.
        </p>

        <div className="special-place-quote">
          “El mismo lugar, dos momentos distintos y una historia
          que todavía tenía mucho por contar”.
        </div>

        <span className="special-place-heart">♥</span>
      </div>
    </section>
  );
}

export default SpecialPlace;
