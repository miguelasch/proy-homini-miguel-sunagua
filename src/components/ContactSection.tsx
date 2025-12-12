import './ContactSection.css'

export default function ContactSection() {
  return (
    <section id="contact" className="contact-section">
      <div className="contact-inner">
        <div className="contact-info">
          <h2>CONTACTANOS</h2>
          <p className="lead"><strong>¿Necesitas ayuda?</strong><br/>Contacta con nuestro equipo de atención al cliente. De lunes a viernes de 8 a 17 hs.</p>
        </div>

        <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
          <div className="row">
            <div className="col">
              <input type="text" placeholder="Nombre y apellido" name="name" />
            </div>
            <div className="col">
              <input type="text" placeholder="Asunto" name="subject" />
            </div>
          </div>

          <div className="row">
            <div className="col">
              <input type="text" placeholder="Teléfono" name="phone" />
            </div>
            <div className="col textarea-col">
              <textarea placeholder="Mensaje" name="message" rows={6}></textarea>
            </div>
          </div>

          <div className="row">
            <div className="col">
              <input type="email" placeholder="Email" name="email" />
            </div>
            <div className="col checkbox-col">
              <label className="checkbox-label"><input type="checkbox" /> Boletín por email</label>
            </div>
          </div>

          <div className="form-footer">
            <button className="submit-btn" type="submit">ENVIAR</button>
            <p className="disclaimer">Los datos suministrados son confidenciales y serán tratados como privados. Gracias por el interés.</p>
          </div>
        </form>
      </div>
    </section>
  )
}
