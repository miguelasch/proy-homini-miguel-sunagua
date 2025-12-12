import { useState, useMemo, useEffect } from 'react'
import './ProductCarousel.css'
import prodc1 from '../assets/banners/prodc1.jpg'
import prodc2 from '../assets/banners/prodc2.jpg'
import prodc3 from '../assets/banners/prodc3.jpg'
import prodc4 from '../assets/banners/prodc4.jpg'
import prodc5 from '../assets/banners/prodc5.jpg'
import prodc6 from '../assets/banners/prodc6.jpg'
import prodc7 from '../assets/banners/prodc7.jpg'
import prodc8 from '../assets/banners/prodc8.jpg'
import prodc9 from '../assets/banners/prodc9.jpg'
import prodc10 from '../assets/banners/prodc10.jpg'
import prodc11 from '../assets/banners/prodc11.jpg'

interface Product {
  id: number
  name: string
  price: string
  image: string
  badge: 'NOVEDAD' | 'NUEVO'
}

export default function ProductCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [itemsPerView, setItemsPerView] = useState(3)

  const products: Product[] = useMemo(
    () => [
      { id: 1, name: 'TREPADOR SHINE', price: '$U 290', image: prodc1, badge: 'NOVEDAD' },
      { id: 2, name: 'AROS MARJORIE', price: '$U 550', image: prodc2, badge: 'NUEVO' },
      { id: 3, name: 'TREPADOR PASCUALINA', price: '$U 150', image: prodc3, badge: 'NOVEDAD' },
      { id: 4, name: 'COLLAR ELEGANTE', price: '$U 380', image: prodc4, badge: 'NUEVO' },
      { id: 5, name: 'PULSERA DORADA', price: '$U 420', image: prodc5, badge: 'NOVEDAD' },
      { id: 6, name: 'ANILLO CLÁSICO', price: '$U 200', image: prodc6, badge: 'NUEVO' },
      { id: 7, name: 'BRAZALETE BRILLANTE', price: '$U 480', image: prodc7, badge: 'NOVEDAD' },
      { id: 8, name: 'GARGANTILLA MINIMAL', price: '$U 320', image: prodc8, badge: 'NUEVO' },
      { id: 9, name: 'PENDIENTES LARGOS', price: '$U 270', image: prodc9, badge: 'NOVEDAD' },
      { id: 10, name: 'ARO DE ORO', price: '$U 450', image: prodc10, badge: 'NUEVO' },
      { id: 11, name: 'CADENA DELICADA', price: '$U 360', image: prodc11, badge: 'NOVEDAD' }
    ],
    []
  )

  // Detect screen size on mount and resize
  const handleResize = () => {
    if (typeof window !== 'undefined') {
      if (window.innerWidth <= 480) {
        setItemsPerView(1)
      } else if (window.innerWidth <= 768) {
        setItemsPerView(2)
      } else {
        setItemsPerView(3)
      }
    }
  }

  // Initialize on mount
  useEffect(() => {
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const maxIndex = Math.ceil(products.length / itemsPerView) - 1

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? maxIndex : prev - 1))
  }

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === maxIndex ? 0 : prev + 1))
  }

  const visibleProducts = products.slice(
    currentIndex * itemsPerView,
    currentIndex * itemsPerView + itemsPerView
  )

  return (
    <section className="carousel-section">
      <div className="carousel-container">
        <button className="carousel-arrow carousel-arrow-left" onClick={handlePrev} aria-label="Anterior">
          ◀
        </button>

        <div className="carousel-wrapper">
          <div className="carousel-track">
            {visibleProducts.map((product) => (
              <div key={product.id} className="carousel-item">
                <div className="product-card">
                  <div className="product-image-wrapper">
                    <img src={product.image} alt={product.name} className="product-image" />
                    <div className="product-badges">
                      <span className="product-badge">NOVEDAD</span>
                      <span className="product-badge">NUEVO</span>
                    </div>
                    <button className="product-heart-overlay" aria-label="Agregar a favoritos">
                      ❤️
                    </button>
                  </div>
                  <h3 className="product-name">{product.name}</h3>
                  <p className="product-price">{product.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button className="carousel-arrow carousel-arrow-right" onClick={handleNext} aria-label="Siguiente">
          ▶
        </button>
      </div>

      <div className="carousel-dots">
        {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
          <button
            key={idx}
            className={`dot ${idx === currentIndex ? 'active' : ''}`}
            onClick={() => setCurrentIndex(idx)}
            aria-label={`Ir a vista ${idx + 1}`}
          ></button>
        ))}
      </div>
    </section>
  )
}
