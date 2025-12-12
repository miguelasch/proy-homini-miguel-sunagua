import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useTheme } from '../App'
import './Navigation.css'
import logo from '../assets/banners/logo.png'

export default function Navigation() {
  const { t, i18n } = useTranslation()
  const { theme, toggleTheme } = useTheme()
  const [menuOpen, setMenuOpen] = useState(false)

  const handleLanguageChange = (lang: string) => {
    i18n.changeLanguage(lang)
    localStorage.setItem('language', lang)
  }

  const closeMenu = () => {
    setMenuOpen(false)
  }

  return (
    <nav className="navbar">
      <div className="nav-container">
        <button
          className={`hamburger ${menuOpen ? 'active' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div className={`nav-menu ${menuOpen ? 'active' : ''}`}>
          <Link to="/" className="nav-link" onClick={closeMenu}>
            {t('nav.home')}
          </Link>
          <Link to="/category/aros" className="nav-link" onClick={closeMenu}>
            {t('categories.aros', 'AROS')}
          </Link>
          <Link to="/category/brazaletes" className="nav-link" onClick={closeMenu}>
            {t('categories.brazaletes', 'BRAZALETES')}
          </Link>
          <Link to="/category/gargantillas" className="nav-link" onClick={closeMenu}>
            {t('categories.gargantillas', 'GARGANTILLAS')}
          </Link>
          <Link to="/category/anillos" className="nav-link" onClick={closeMenu}>
            {t('categories.anillos', 'ANILLOS')}
          </Link>
          <Link to="/category/lentes" className="nav-link" onClick={closeMenu}>
            {t('categories.lentes', 'LENTES')}
          </Link>
          <Link to="/category/bolsos-billeteras" className="nav-link" onClick={closeMenu}>
            {t('categories.bolsos_billeteras', 'BOLSOS Y BILLETERAS')}
          </Link>
          <Link to="/category/ninas" className="nav-link" onClick={closeMenu}>
            {t('categories.ninas', 'NIÑAS')}
          </Link>
          <Link to="/sale" className="nav-link" onClick={closeMenu}>
            {t('categories.sale', 'SALE')}
          </Link>
          <Link to="/otros" className="nav-link" onClick={closeMenu}>
            {t('categories.otros', 'OTROS')}
          </Link>
          <Link to="/search" className="nav-link nav-icon" onClick={closeMenu} aria-label="Buscar">
            🔍
          </Link>
          <Link to="/profile" className="nav-link nav-icon" onClick={closeMenu} aria-label="Perfil">
            👤
          </Link>
          <Link to="/cart" className="nav-link nav-icon" onClick={closeMenu} aria-label="Carrito">
            🛍️
          </Link>
          <Link to="/favorites" className="nav-link nav-icon" onClick={closeMenu} aria-label="Favoritos">
            ❤️
          </Link>

        </div>

        <div className="nav-controls">
          <button
            className="theme-toggle"
            onClick={toggleTheme}
            title="Toggle theme"
            aria-label="Toggle theme"
          >
            {theme === 'light' ? '🌙' : '☀️'}
          </button>

          <div className="language-selector">
            <button
              className={`lang-btn ${i18n.language === 'es' ? 'active' : ''}`}
              onClick={() => handleLanguageChange('es')}
            >
              ES
            </button>
            <button
              className={`lang-btn ${i18n.language === 'en' ? 'active' : ''}`}
              onClick={() => handleLanguageChange('en')}
            >
              EN
            </button>
          </div>
        </div>
        
        <Link to="/" className="nav-logo" onClick={closeMenu} aria-label="HONOMI home">
          <img src={logo} alt="HONOMI" className="nav-logo-img" />
        </Link>
      </div>
    </nav>
  )
}
