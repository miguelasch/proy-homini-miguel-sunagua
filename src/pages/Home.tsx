import Banner from '../components/Banner'
import ProductCarousel from '../components/ProductCarousel'
import FeaturedGrid from '../components/FeaturedGrid'
import FeaturedRow4 from '../components/FeaturedRow4'
import './Home.css'
import immImage from '../assets/banners/imm.jpg'
import imm2Image from '../assets/banners/imm2.jpg'

export default function Home() {
  return (
    <div className="home">
      <Banner />

      <section className="imm-section">
        <img src={immImage} alt="Colección destacada" className="imm-image" />
      </section>

      <ProductCarousel />

      <FeaturedGrid />

      <section className="imm2-section">
        <img src={imm2Image} alt="Colección secundaria" className="imm2-image" />
      </section>

      <FeaturedRow4 />
    </div>
  )
}
