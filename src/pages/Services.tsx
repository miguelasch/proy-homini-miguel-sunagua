import { useTranslation } from 'react-i18next'
import Card from '../components/Card'
import Button from '../components/Button'
import nmImg from '../assets/banners/nm.jpg'
import pmImg from '../assets/banners/pm.jpg'
import tmImg from '../assets/banners/tm.jpg'
import hmImg from '../assets/banners/hm.jpg'
import smImg from '../assets/banners/sm.jpg'
import dmImg from '../assets/banners/dm.jpg'
import './Services.css'

export default function Services() {
  const { t } = useTranslation()

  const services = [
    {
      icon: '🎸',
      title: 'Heavy Metal',
      description: 'Bandas legendarias, riffs potentes y solos épicos. De Black Sabbath a Metallica.',
      bg: hmImg
    },
    {
      icon: '🎼',
      title: 'Symphonic Metal',
      description: 'Metal orquestado con voces operísticas. Nightwish, Epica, Within Temptation.',
      bg: smImg
    },
    {
      icon: '🎭',
      title: 'Death Metal',
      description: 'Brutal, intenso y desgarrador. Para los más exigentes amantes del metal extremo.',
      bg: dmImg
    },
    {
      icon: '⚡',
      title: 'Thrash Metal',
      description: 'Velocidad y técnica al máximo. Slayer, Megadeth, Testement y más.',
      bg: tmImg
    },
    {
      icon: '🔥',
      title: 'Nu Metal',
      description: 'Lo experimental y moderno. De Korn y Slipknot a Linkin Park y Deftones.',
      bg: nmImg
    },
    {
      icon: '🎙️',
      title: 'Power Metal',
      description: 'Épico, melódico y poderoso. Dragonforce, Gamma Ray, Iced Earth y leyendas.',
      bg: pmImg
    }
  ]

  return (
    <div className="services">
      <div className="services-header">
        <h1>{t('services.title')}</h1>
        <p>Explora nuestra colección de géneros metal y rock</p>
      </div>

      <div className="services-grid">
        {services.map((service, index) => (
          <Card
            key={index}
            icon={service.icon}
            title={service.title}
            description={service.description}
            className="genre-card"
            style={{
              backgroundImage: `url(${service.bg})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundBlendMode: 'multiply'
            }}
          >
            <Button variant="primary" size="small">
              Ver más
            </Button>
          </Card>
        ))}
      </div>

      <section className="services-features">
        <h2>¿Por qué MetalRock Store? 🤘</h2>
        <div className="features-grid">
          <div className="feature">
            <span className="feature-icon">🎵</span>
            <h3>Mayor Variedad</h3>
            <p>Todos los géneros metal y rock en un solo lugar</p>
          </div>
          <div className="feature">
            <span className="feature-icon">💎</span>
            <h3>Mejor Calidad</h3>
            <p>Productos auténticos y ediciones limitadas</p>
          </div>
          <div className="feature">
            <span className="feature-icon">🚀</span>
            <h3>Envío Rápido</h3>
            <p>Tus compras llegan en tiempo récord</p>
          </div>
          <div className="feature">
            <span className="feature-icon">🛡️</span>
            <h3>Garantía Total</h3>
            <p>Satisfacción garantizada o tu dinero de vuelta</p>
          </div>
        </div>
      </section>
    </div>
  )
}
