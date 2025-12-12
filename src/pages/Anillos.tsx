import './Anillos.css'
import prodc1 from '../assets/banners/prodc1.jpg'
import prodc2 from '../assets/banners/prodc2.jpg'
import prodc3 from '../assets/banners/prodc3.jpg'
import prodc4 from '../assets/banners/prodc4.jpg'
export default function Anillos() {
  const products = [
    { id: 'p1', img: prodc1, name: 'Anillo Amapola', price: '$U 690' },
    { id: 'p2', img: prodc2, name: 'Anillo Iroko', price: '$U 690' },
    { id: 'p3', img: prodc3, name: 'Anillo Dolce', price: '$U 790' },
    { id: 'p4', img: prodc4, name: 'Anillo Castilla', price: '$U 690' }
  ]

  // favorites state reserved for future functionality

  return (
    <div className="anillos-page">
      <div className="anillos-header">
        <h1>ANILLOS</h1>
        <button className="filter-btn">FILTRAR Y ORDENAR</button>
      </div>

      <div className="anillos-grid">
        {products.map(p => (
          <div className="product" key={p.id}>
            <div className="img-wrap">
              <img src={p.img} alt={p.name} />
              <button className="fav">♡</button>
            </div>
            <div className="meta">
              <div className="name">{p.name}</div>
              <div className="price">{p.price}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
