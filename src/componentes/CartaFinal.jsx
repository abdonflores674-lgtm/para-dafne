import { useState } from 'react'
import '../styles/CartaFinal.css'

function CartaFinal() {
  const [abierta, setAbierta] = useState(false)

  return (
    <section className="carta-final-section">
      <p className="carta-etiqueta">CON TODO MI CARIÑO</p>

      <h2>Una última carta para ti</h2>

      <p className="carta-intro">
        Hay cosas que merecen quedarse escritas para siempre...
      </p>

      <div className={`sobre ${abierta ? 'sobre-abierto' : ''}`}>
        <div className="sobre-interior"></div>

        <div className="carta-papel">
          <p className="carta-fecha">Para alguien muy especial</p>

          <h3>Mi querida Dafne:</h3>

          <p>
            Me resulta complejo expresar con palabras lo que siento por ti, porque sé que ni con todas las palabras del mundo lograría describir este amor tan inmenso que me habita. Me regalas una paz y una dicha que me embargan con el simple hecho de tenerte a mi lado. Quiero que jamás olvides que te amo profundamente y que la distancia no es un obstáculo para manifestarte mi cariño. Tengo un obsequio más para ti, pero por ahora espero que disfrutes este hermoso rincón que creé para evocar mi amor. Debo confesar que no imaginé volver a enamorarme de ti, pero me complace enormemente haberlo hecho, porque de verdad me haces inmensamente feliz, y anhelo poder hacerte igual de dichosa, o incluso más. Ten siempre presente que yo daría todo por ti, porque te amo física, emocional y mentalmente; te amo con todo mi corazón, con toda mi alma y con todo mi espíritu.
          </p>

          <p>
            Amo poder conversar contigo de lo que sea, amor, porque a tu lado no necesito ser alguien más que yo mismo. Admiro tu forma de ser y la manera en que me complementas con cada detalle tuyo. Me fascina que seas tan expresiva, como yo jamás podría serlo; adoro verte entusiasmada por las cosas que te apasionan, y me encanta cuando me hablas con fervor y emoción de algo que te gusta. Amo esos datos que me compartes de la nada, porque así eres tú, mi Dafne.
          </p>

          <p>
           Eres tan bella como la luna y las estrellas del firmamento; eres la brújula que me mantiene en el buen camino, el sol que ilumina mis mañanas y la luna que alumbra mis noches. Eres esa brisa que tanto aprecio en un día de calor, o esa lluvia que me envuelve en serenidad. Mi Dafne, posees una hermosura que nadie podría concebir. Ten por seguro que contigo pienso intentarlo una y otra vez, una infinidad de veces; contigo lo quiero todo, quiero vivirlo todo, porque tú eres mi todo. Y con ello, jamás olvides que eres mi mujer y que te amo con toda el alma.
          </p>

          <p className="carta-despedida">
            Con muchísimo cariño,
            <br />
            Siempre yo tu amor eterno.
          </p>
        </div>

        <div className="sobre-solapa"></div>
        <div className="sobre-sello">♥</div>
        <div className="destellos" aria-hidden="true">
  <span>✦</span>
  <span>✧</span>
  <span>✦</span>
  <span>✧</span>
  <span>✦</span>
</div>
      </div>

      

      <button
        className="boton-carta"
        onClick={() => setAbierta(!abierta)}
      >
        {abierta ? 'Cerrar mi carta' : 'Abrir mi última carta'}
      </button>

      <p className="carta-pie">
        Algunas palabras merecen leerse más de una vez.
      </p>
      <div className="final-aniversario">
  <h2>¡Feliz aniversario, mi amor!</h2>

  <div className="gatitos">
    <div className="gatito">
      <span className="corazon-gatito">♥</span>
      <span className="gato-negro">🐈‍⬛</span>
    </div>

    <div className="gatito">
      <span className="corazon-gatito">♥</span>
      <span className="gato-blanco">🐈</span>
    </div>
  </div>
</div>
    </section>
    
  )
}

export default CartaFinal