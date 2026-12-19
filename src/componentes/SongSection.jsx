import { useRef, useState } from 'react'
import '../styles/SongSection.css'

const base = import.meta.env.BASE_URL

function SongSection() {
  const audioRef = useRef(null)

  const [playing, setPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)

  const formatTime = (time) => {
    if (!Number.isFinite(time)) return '0:00'

    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)

    return `${minutes}:${String(seconds).padStart(2, '0')}`
  }

  const togglePlay = async () => {
    const audio = audioRef.current

    if (!audio) return

    if (audio.paused) {
      try {
        await audio.play()
        setPlaying(true)
      } catch (error) {
        console.error('No se pudo reproducir el audio:', error)
        setPlaying(false)
      }
    } else {
      audio.pause()
      setPlaying(false)
    }
  }

  const handleSeek = (event) => {
    const value = Number(event.target.value)

    if (audioRef.current) {
      audioRef.current.currentTime = value
      setCurrentTime(value)
    }
  }

  return (
    <section className="song-section" id="nuestra-cancion">

      <div className="song-container">

        <p className="song-eyebrow">
          UNA HISTORIA EN VIÑETAS
        </p>

        <h2 className="song-title">
          Nuestra canción
        </h2>

        <p className="song-subtitle">
          Algunas canciones cuentan historias que las palabras no pueden explicar.
        </p>

        {/* ILUSTRACIÓN PRINCIPAL */}

        <div className="song-illustration">
          <img
            src={`${base}fotos/peter-gwen.jpg`}
            alt="Ilustración de Spider-Man y Gwen"
          />

          <div className="illustration-caption">
            TWO HEARTS. ONE STORY.
          </div>
        </div>

        {/* REPRODUCTOR */}

        <div className="music-player">

          <div className="music-info">
            <span className="music-label">
              NUESTRA CANCIÓN
            </span>

            <h3>Gone, Gone, Gone</h3>

            <p>Phillip Phillips</p>
          </div>

          <audio
            ref={audioRef}
            src={`${base}nuestra-cancion.mp3`}
            preload="metadata"
            onTimeUpdate={() =>
              setCurrentTime(audioRef.current.currentTime)
            }
            onLoadedMetadata={() =>
              setDuration(audioRef.current.duration)
            }
            onEnded={() => setPlaying(false)}
          />

          <button
            className="play-button"
            onClick={togglePlay}
            aria-label={playing ? 'Pausar canción' : 'Reproducir canción'}
          >
            {playing ? 'Ⅱ' : '▶'}
          </button>

          <div className="music-progress">

            <span>{formatTime(currentTime)}</span>

            <input
              type="range"
              min="0"
              max={duration || 0}
              value={Math.min(currentTime, duration || 0)}
              onChange={handleSeek}
              className="progress-bar"
              aria-label="Progreso de la canción"
            />

            <span>{formatTime(duration)}</span>

          </div>

          <div className="volume-control">
            <label htmlFor="song-volume">VOLUMEN</label>

            <input
              id="song-volume"
              type="range"
              min="0"
              max="1"
              step="0.01"
              defaultValue="1"
              onChange={(event) => {
                if (audioRef.current) {
                  audioRef.current.volume = Number(event.target.value)
                }
              }}
            />
          </div>

        </div>

        {/* CARTA */}

        <article className="song-letter">

          <span className="letter-decoration">✦</span>

          <p className="letter-eyebrow">
            PARA TI, CON TODO MI CARIÑO
          </p>

          <h3>¿Por qué elegí esta canción?</h3>

          <div className="letter-content">
            <p>
             Elegí esta canción no solo porque la adoro desde que la conocí gracias a Spider-Man, sino porque su letra retrata, de algún modo, lo que siento por ti y lo que me invade cuando estoy a tu lado. Tal como dice la canción, yo haría todo por ti, incluso lo indecible, porque te amo demasiado. Cuando uno se enamora de verdad, está dispuesto a todo, y yo estoy dispuesto a entregarlo todo por ti, mi amor, mi princesa, mi mujer, mi reina, mi diosa.
            </p>

            <p>
             A donde tú vayas, yo iré. Eres mi refugio, mi lugar seguro, mi remanso de paz. Atesoro los momentos que compartimos y anhelo recorrer este sendero contigo. Sabes bien que siempre he preferido caminar en solitario y que nunca me agradó trabajar en equipo, pero contigo es con quien deseo avanzar de la mano por el camino de la vida.
            </p>

            <p>
             Contigo quiero que funcione, y por eso daré lo mejor de mí: te respaldaré y estaré a tu lado pese a cualquier adversidad. Si estás a punto de caer, sostendré tu espalda para que no tropieces, y si caes, te tenderé mi mano para que te levantes. Siempre podrás contar conmigo; adonde vayas, quiero ir contigo, porque, como Peter le dijo a Gwen, "eres mi camino y siempre lo serás".
            </p>

            <p>
             Gracias por haber llegado a mi vida, pues gracias a ti conozco tanto el dolor como el deleite de amar. Y no lo olvides: como dice la canción, si necesitas ayuda, mentiré, engañaré, suplicaré y sobornaré.
            </p>
          </div>

          <p className="letter-signature">
            Con cariño, para ti. ❤️
          </p>

        </article>

        {/* COLLAGE */}

        <div className="memory-section">

          <h3>Pequeños recuerdos, grandes momentos</h3>

          <p>
            Cada fotografía guarda una parte de nuestra historia.
          </p>

          <div className="photo-collage">

            <div className="polaroid polaroid-one">
              <img src={`${base}fotos/recuerdo1.jpg`} alt="Nuestro recuerdo 1" />
              <span>Un momento especial ❤️</span>
            </div>

            <div className="polaroid polaroid-two">
              <img src={`${base}fotos/recuerdo2.jpg`} alt="Nuestro recuerdo 2" />
              <span>De esos que no se olvidan</span>
            </div>

            <div className="polaroid polaroid-three">
              <img src={`${base}fotos/recuerdo3.jpg`} alt="Nuestro recuerdo 3" />
              <span>Mi parte favorita de la historia</span>
            </div>

          </div>

        </div>

        <p className="song-footer">
          END OF THIS CHAPTER... ❤️
        </p>

      </div>

    </section>
  )
}

export default SongSection
