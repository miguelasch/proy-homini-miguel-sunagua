import './Footer.css'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-socials">
          <a href="#" aria-label="WhatsApp" className="social-whatsapp">🟢</a>
          <a href="#" aria-label="X (Twitter)" className="social-x">𝕏</a>
          <a href="#" aria-label="YouTube" className="social-youtube">▶️</a>
          <a href="#" aria-label="Instagram" className="social-instagram">📷</a>
          <a href="#" aria-label="Spotify" className="social-spotify">🎵</a>
        </div>

        <div className="footer-promo">
          <h4>FORMA PARTE DEL UNIVERSO HÓNOMI</h4>
          <p>OBTÉN UN 15% OFF EN TU PRIMERA COMPRA</p>
          <small>¿Qué te espera? Noticias, ofertas exclusivas, inspiración y más.</small>
        </div>

        <div className="footer-columns">
          <div className="col">
            <h5>CONTACTO</h5>
            <ul>
              <li><a href="/contact">CONTÁCTANOS</a></li>
              <li>¿DÓNDE ENCONTRARNOS?</li>
              <li>SÍGUENOS EN:</li>
            </ul>
          </div>

          <div className="col">
            <h5>INFORMACIÓN</h5>
            <ul>
              <li>MATERIALES Y CUIDADOS</li>
              <li>GUÍA DE TALLA</li>
              <li>ENVÍOS Y ENTREGAS</li>
              <li>CAMBIOS Y GARANTÍAS</li>
            </ul>
          </div>

          <div className="col">
            <h5>CATEGORÍAS</h5>
            <ul>
              <li>AROS</li>
              <li>BRAZALETES</li>
              <li>GARGANTILLAS</li>
              <li>ANILLOS</li>
              <li>LENTES</li>
              <li>BOLSOS Y BILLETERAS</li>
              <li>NIÑAS</li>
              <li>SALE</li>
            </ul>
          </div>

          <div className="col">
            <h5>SOBRE NOSOTRAS</h5>
            <ul>
              <li>MAGAZINE</li>
              <li>#HÓNOMI</li>
              <li>LA MARCA</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-left">&copy; {currentYear} HÓNOMI</div>
        <div className="footer-bottom-right">
          <span className="icon">🔍</span>
          <span className="icon">📦</span>
          <span className="icon">❤️</span>
        </div>
      </div>
    </footer>
  )
}
