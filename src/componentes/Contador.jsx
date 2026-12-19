import { useEffect, useState } from 'react'
import '../styles/Contador.css'

const FECHA_INICIO = new Date('2026-11-18T18:48:00-04:00')

function calcularTiempo() {
  const diferencia = Math.max(0, Date.now() - FECHA_INICIO.getTime())
  const totalSegundos = Math.floor(diferencia / 1000)

  return {
    dias: Math.floor(totalSegundos / 86400),
    horas: Math.floor((totalSegundos % 86400) / 3600),
    minutos: Math.floor((totalSegundos % 3600) / 60),
    segundos: totalSegundos % 60,
  }
}

function Contador() {
  const [tiempo, setTiempo] = useState(calcularTiempo)

  useEffect(() => {
    const intervalo = setInterval(() => {
      setTiempo(calcularTiempo())
    }, 1000)

    return () => clearInterval(intervalo)
  }, [])

  return (
    <section className="contador-section">
      <p className="contador-etiqueta">DESDE AQUEL DÍA TAN ESPECIAL</p>

      <h2>Cada día contigo</h2>

      <p className="contador-frase">
        No cuento los días que pasan, agradezco cada día que comparto contigo.
      </p>

      <div className="contador-reloj">
        <div className="contador-numero">
          <strong>{tiempo.dias}</strong>
          <span>DÍAS</span>
        </div>

        <div className="contador-numero">
          <strong>{String(tiempo.horas).padStart(2, '0')}</strong>
          <span>HORAS</span>
        </div>

        <div className="contador-numero">
          <strong>{String(tiempo.minutos).padStart(2, '0')}</strong>
          <span>MINUTOS</span>
        </div>

        <div className="contador-numero">
          <strong>{String(tiempo.segundos).padStart(2, '0')}</strong>
          <span>SEGUNDOS</span>
        </div>
      </div>

      <p className="contador-pie">
        Y que el tiempo siga sumando recuerdos juntos.
      </p>
    </section>
  )
}

export default Contador