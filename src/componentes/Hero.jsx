
import '../styles/Hero.css'

function Hero() {
  return (
    <main className="hero">
      <div className="hero-overlay"></div>

      <div className="hero-content">
        <p className="hero-eyebrow">
          PARA DAFNE, CON TODO MI CARIÑO
        </p>

        <div className="hero-line"></div>

        <h1>
          Volvería a encontrarte
          <span>en todas las vidas</span>
        </h1>

        <p className="hero-description">
          Hay historias que no se planean,
          personas que llegan sin avisar
          y encuentros que cambiarían
          todas nuestras vidas.
        </p>

        <a href="#historia" className="hero-button">
          Comenzar esta historia
          <span>↓</span>
        </a>

        <p className="hero-date">
          Una historia que merece ser contada
        </p>
      </div>
    </main>
  )
}

export default Hero
