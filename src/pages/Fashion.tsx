import Footer from '../components/Footer'
import './Fashion.css'

export default function Fashion() {
  return (
    <div className="fashion-page">
      <section className="fashion-header">
        <h1>Moda heavy metal</h1>
        <p>Ropa, accesorios y estilo auténtico para hombres y mujeres metaleros.</p>
      </section>
      <div className="fashion-content">
        <h2>Catálogo</h2>
        <p>Próximamente: prendas, camisetas, chaquetas y más para tu look metalero.</p>
      </div>
      <Footer />
    </div>
  )
}
