import { useState, useEffect } from 'react'
import './Banner.css'
import car1 from '../assets/banners/car1.jpg'
import car2 from '../assets/banners/car2.jpg'
import car3 from '../assets/banners/car3.jpg'
import car4 from '../assets/banners/car4.jpg'
import car5 from '../assets/banners/car5.jpg'
import car6 from '../assets/banners/car6.jpg'
import car7 from '../assets/banners/car7.jpg'

interface BannerProps {
  title?: string
  subtitle?: string
  cta?: {
    text: string
    onClick: () => void
  }
}

export default function Banner(props: BannerProps) {
  void props // props kept for API compatibility; currently not used because banner shows only images
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  const bannerImages = [car1, car2, car3, car4, car5, car6, car7]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % bannerImages.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [bannerImages.length])

  return (
    <div
      className="banner"
      style={{
        backgroundImage: `url(${bannerImages[currentImageIndex]})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      <div className="banner-overlay"></div>
      <div className="banner-dots">
        {bannerImages.map((_, index) => (
          <button
            key={index}
            className={`dot ${index === currentImageIndex ? 'active' : ''}`}
            onClick={() => setCurrentImageIndex(index)}
            aria-label={`Go to slide ${index + 1}`}
          ></button>
        ))}
      </div>
    </div>
  )
}
