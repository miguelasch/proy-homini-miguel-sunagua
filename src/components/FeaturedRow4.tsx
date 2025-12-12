import './FeaturedRow4.css'
import f41 from '../assets/banners/f41.jpg'
import f42 from '../assets/banners/f42.jpg'
import f43 from '../assets/banners/f43.jpg'
import f44 from '../assets/banners/f44.jpg'

export default function FeaturedRow4() {
  const items = [
    { img: f41, title: 'EXPERIENCIAS HONOMI', subtitle: 'Pequeñas historias que inspiran' },
    { img: f42, title: 'LO QUE DICEN', subtitle: 'Reseñas reales y sinceras' },
    { img: f43, title: 'MOMENTOS', subtitle: 'Detalles que nos regalan sonrisas' },
    { img: f44, title: 'HISTORIAS', subtitle: 'Encuentra tu recuerdo' }
  ]

  return (
    <section className="featured-row4">
      <div className="row4-grid">
        {items.map((it, idx) => (
          <div className="row4-item" key={idx}>
            <img src={it.img} alt={`f4${idx + 1}`} />
            <div className="row4-text">
              <h4>{it.title}</h4>
              <p>{it.subtitle}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
