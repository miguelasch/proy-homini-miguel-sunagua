import Footer from '../components/Footer'
import './Instruments.css'

export default function Instruments() {
  return (
    <div className="instruments-page">
      <section className="instruments-header">
        <h1>Instrumentos musicales</h1>
        <p>Descubre guitarras, bajos, baterías y más. Calidad profesional para todos los estilos.</p>
      </section>
      <div className="instruments-content">
        <h2>Catálogo</h2>
        <p>Próximamente: catálogo de instrumentos y accesorios para músicos metaleros.</p>
      </div>
      <Footer />
    </div>
  )
}
