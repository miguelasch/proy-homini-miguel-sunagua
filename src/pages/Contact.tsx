import { useTranslation } from 'react-i18next'
import ContactSection from '../components/ContactSection'
import './Contact.css'

export default function Contact() {
  useTranslation()

  return (
    <div>
      <ContactSection />
    </div>
  )
}
