
import "../styles/Timeline.css";

const memories = [
  {
    year: "2021",
    title: "Una conversación inesperada",
    text: "Nos conocimos durante aquellas clases virtuales. Al principio no te caí demasiado bien, pero un día terminamos siendo los últimos en clase y comenzamos a conversar. Fue una de las mejores conversaciones que había tenido. Desde entonces empezaste a gustarme, aunque todavía no lo sabías."
  },
  {
    year: "2022",
    title: "Por fin, frente a frente",
    text: "Un año después nos conocimos en persona, en el colegio. Descubrimos que lo que sentíamos era mutuo, pero sabíamos que no podíamos estar juntos en ese momento. Aun así, vivimos recuerdos especiales, como aquella primera salida a escondidas y nuestra primera vez en la parada del Puma."
  },
  {
    year: "2023 — 2024",
    title: "Aunque estuviéramos lejos",
    text: "Cambiaste de colegio y las cosas comenzaron a ser diferentes. Ya no hablábamos como antes y apenas nos veíamos una o dos veces al año. Hubo momentos en los que me sentí rechazado y traté de seguir adelante, pero seguías siendo alguien demasiado importante para mí."
  },
  {
    year: "2025",
    title: "Dos caminos, una historia pendiente",
    text: "Ambos vivimos otras relaciones y nuestra comunicación disminuyó todavía más. Cuando parecía que nuestros caminos podían separarse definitivamente, la vida volvió a darnos la oportunidad de encontrarnos."
  },
  {
    year: "2026",
    title: "Esta vez nos elegimos",
    text: "En julio comenzamos a hablar cada vez más. Llegaron las llamadas, los encuentros y nuevos recuerdos. Hasta que llegó aquel 18 de noviembre, a las 18:48. Después de tantos años, comenzaba una nueva etapa para nosotros."
  }
];

export default function Timeline() {
  return (
    <section className="timeline-section" id="historia">
      <div className="timeline-heading">
        <span>NUESTRO CAMINO</span>
        <h2>Antes de ser nosotros</h2>
        <p>
          Cinco años de momentos, caminos y sentimientos
          que nos trajeron hasta aquí.
        </p>
      </div>

      <div className="timeline">
        {memories.map((memory, index) => (
          <article className="timeline-card" key={memory.year}>
            <div className="timeline-number">
              0{index + 1}
            </div>

            <div className="timeline-content">
              <span className="timeline-year">
                {memory.year}
              </span>
              <h3>{memory.title}</h3>
              <p>{memory.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
