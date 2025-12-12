import './FeaturedGrid.css'
import f11 from '../assets/banners/f11.jpg'
import f12 from '../assets/banners/f12.jpg'
import f13 from '../assets/banners/f13.jpg'
import f21 from '../assets/banners/f21.jpg'
import f22 from '../assets/banners/f22.jpg'
import f23 from '../assets/banners/f23.jpg'
import f31 from '../assets/banners/f31.jpg'
import f32 from '../assets/banners/f32.jpg'
import f33 from '../assets/banners/f33.jpg'

export default function FeaturedGrid() {
  return (
    <section className="featured-grid-section">
      <div className="featured-grid">
        <div className="featured-item">
          <img src={f11} alt="f11" />
          <div className="featured-text">
            <h3>TUS FAVORITOS</h3>
            <p>EL COMPLEMENTO PERFECTO</p>
          </div>
        </div>

        <div className="featured-item">
          <img src={f12} alt="f12" />
          <div className="featured-text">
            <h3>AROS</h3>
            <p>CREA TU SET ÚNICO</p>
          </div>
        </div>

        <div className="featured-item blank">
          <img src={f13} alt="f13" />
        </div>

        <div className="featured-item blank">
          <img src={f21} alt="f21" />
        </div>

        <div className="featured-item">
          <img src={f22} alt="f22" />
          <div className="featured-text">
            <h3>BRAZALETES</h3>
            <p>EXPLORA TODA LA COLECCIÓN</p>
          </div>
        </div>

        <div className="featured-item">
          <img src={f23} alt="f23" />
          <div className="featured-text">
            <h3>ANILLOS</h3>
            <p>DETALLES QUE SUMAN</p>
          </div>
        </div>

        <div className="featured-item">
          <img src={f31} alt="f31" />
          <div className="featured-text">
            <h3>TUS FAVORITOS</h3>
            <p>ENCUENTRA LO TUYO Y DÉJATE ENAMORAR</p>
          </div>
        </div>

        <div className="featured-item">
          <img src={f32} alt="f32" />
          <div className="featured-text">
            <h3>GARGANTILLAS</h3>
            <p>REGALOS ÚNICOS</p>
          </div>
        </div>

        <div className="featured-item blank">
          <img src={f33} alt="f33" />
        </div>
      </div>
    </section>
  )
}
