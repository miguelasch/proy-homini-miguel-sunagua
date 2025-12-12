import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import Button from '../components/Button'
import Card from '../components/Card'
import type { FormData } from '../types'
import './ViewData.css'

export default function ViewData() {
  const { t } = useTranslation()
  const [data, setData] = useState<FormData[]>([])

  useEffect(() => {
    loadData()
  }, [])

  const loadData = () => {
    const stored = localStorage.getItem('formSubmissions')
    if (stored) {
      const parsed = JSON.parse(stored)
      setData(parsed)
    }
  }

  const handleDelete = (id: string) => {
    const updated = data.filter(item => item.id !== id)
    setData(updated)
    localStorage.setItem('formSubmissions', JSON.stringify(updated))
  }

  const handleClearAll = () => {
    if (confirm('¿Estás seguro de que deseas eliminar todos los registros?')) {
      setData([])
      localStorage.removeItem('formSubmissions')
    }
  }

  return (
    <div className="view-data">
      <div className="view-data-header">
        <h1>{t('viewData.title')}</h1>
        <p>Visualiza todos los registros guardados</p>
      </div>

      <div className="data-controls">
        <p className="data-count">Total de registros: <strong>{data.length}</strong></p>
        {data.length > 0 && (
          <Button variant="accent" size="small" onClick={handleClearAll}>
            {t('viewData.clear')}
          </Button>
        )}
      </div>

      {data.length === 0 ? (
        <Card
          title={t('viewData.noData')}
          description="No hay datos registrados en este momento"
          icon="📭"
          className="empty-state"
        />
      ) : (
        <div className="data-container">
          {data.map((item) => (
            <div key={item.id} className="data-card">
              <div className="data-header">
                <h3>{item.name}</h3>
                <span className="data-date">
                  {new Date(item.createdAt).toLocaleDateString('es-ES', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </span>
              </div>

              <div className="data-content">
                <div className="data-field">
                  <label>Email:</label>
                  <p>{item.email}</p>
                </div>

                <div className="data-field">
                  <label>Teléfono:</label>
                  <p>{item.phone}</p>
                </div>

                <div className="data-field full-width">
                  <label>Mensaje:</label>
                  <p>{item.message}</p>
                </div>
              </div>

              <div className="data-actions">
                <Button
                  variant="accent"
                  size="small"
                  onClick={() => handleDelete(item.id)}
                >
                  {t('viewData.delete')}
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
