import "../styles/Gallery.css";

const base = import.meta.env.BASE_URL;

const photos = [
  {
    src: `${base}fotos/foto1.jpg`,
    title: "Un recuerdo especial",
    description: "Un momento que siempre llevaré conmigo."
  },
  {
    src: `${base}fotos/foto2.jpg`,
    title: "Nuestras aventuras",
    description: "Cada salida contigo se vuelve especial."
  },
  {
    src: `${base}fotos/foto3.jpg`,
    title: "Así te veo",
    description: "Una de mis fotografías favoritas."
  },
  {
    src: `${base}fotos/foto4.jpg`,
    title: "Nuestro 2026",
    description: "Un año lleno de recuerdos."
  },
  {
    src: `${base}fotos/foto5.jpg`,
    title: "Momentos espontáneos",
    description: "De esos instantes que no se planean."
  },
  {
    src: `${base}fotos/foto6.jpg`,
    title: "Un presente contigo",
    description: "Y muchos recuerdos más por crear."
  }
];

function Gallery() {
  return (
    <section className="gallery" id="galeria">
      <div className="gallery-heading">
        <span className="gallery-subtitle">Nuestros recuerdos</span>
        <h2>Pequeños momentos, una historia inmensa</h2>
        <p>
          Si pudiera guardar mis momentos favoritos,
          muchos tendrían tu sonrisa.
        </p>
      </div>

      <div className="gallery-grid">
        {photos.map((photo, index) => (
          <article className="gallery-card" key={photo.src}>
            <img
              src={photo.src}
              alt={photo.title}
              className="gallery-image"
              loading="lazy"
            />

            <div className="gallery-overlay">
              <span>0{index + 1}</span>
              <h3>{photo.title}</h3>
              <p>{photo.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Gallery;
