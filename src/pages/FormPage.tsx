import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router-dom'
import FormInput from '../components/FormInput'
import Button from '../components/Button'
import Card from '../components/Card'
import type { FormData } from '../types'
import './FormPage.css'

export default function FormPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  })

  const [errors, setErrors] = useState<Record<string, string>>({})
  const [submitted, setSubmitted] = useState(false)

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.name.trim()) {
      newErrors.name = 'El nombre es requerido'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'El email es requerido'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'El email no es válido'
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'El teléfono es requerido'
    }

    if (!formData.message.trim()) {
      newErrors.message = 'El mensaje es requerido'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    // Crear objeto con ID y timestamp
    const newData: FormData = {
      id: Date.now().toString(),
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      message: formData.message,
      createdAt: new Date()
    }

    // Obtener datos existentes
    const existingData = JSON.parse(localStorage.getItem('formSubmissions') || '[]')

    // Agregar nuevo dato
    existingData.push(newData)

    // Guardar en localStorage
    localStorage.setItem('formSubmissions', JSON.stringify(existingData))

    setSubmitted(true)
    setFormData({ name: '', email: '', phone: '', message: '' })

    // Mostrar mensaje de éxito
    setTimeout(() => {
      alert(t('form.success'))
      navigate('/view-data')
    }, 1500)
  }

  const handleCancel = () => {
    setFormData({ name: '', email: '', phone: '', message: '' })
    setErrors({})
  }

  return (
    <div className="form-page">
      <div className="form-header">
        <h1>{t('form.title')}</h1>
        <p>Completa el formulario para ponerte en contacto con nosotros</p>
      </div>

      <div className="form-container">
        <Card
          title={t('form.title')}
          description="Todos los campos son obligatorios"
          className="form-card"
        >
          <form onSubmit={handleSubmit} className="form">
            <FormInput
              label={t('form.name')}
              name="name"
              type="text"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Juan García"
              required
              error={errors.name}
            />

            <FormInput
              label={t('form.email')}
              name="email"
              type="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="tu@email.com"
              required
              error={errors.email}
            />

            <FormInput
              label={t('form.phone')}
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleInputChange}
              placeholder="+34 123 456 789"
              required
              error={errors.phone}
            />

            <FormInput
              label={t('form.message')}
              name="message"
              type="textarea"
              value={formData.message}
              onChange={handleInputChange}
              placeholder="Cuéntanos cómo podemos ayudarte..."
              required
              error={errors.message}
            />

            <div className="form-buttons">
              <Button variant="primary" type="submit" size="medium">
                {t('form.submit')}
              </Button>
              <Button variant="secondary" type="button" size="medium" onClick={handleCancel}>
                {t('form.cancel')}
              </Button>
            </div>
          </form>

          {submitted && (
            <div className="success-message">
              ✓ {t('form.success')}
            </div>
          )}
        </Card>

        <div className="form-info">
          <Card title="Información de Contacto" description="">
            <div className="info-item">
              <span className="info-icon">📞</span>
              <div>
                <p className="info-label">Teléfono</p>
                <p>+34 123 456 789</p>
              </div>
            </div>
            <div className="info-item">
              <span className="info-icon">✉️</span>
              <div>
                <p className="info-label">Email</p>
                <p>info@myproject.com</p>
              </div>
            </div>
            <div className="info-item">
              <span className="info-icon">📍</span>
              <div>
                <p className="info-label">Dirección</p>
                <p>Calle Principal 123, Ciudad</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
