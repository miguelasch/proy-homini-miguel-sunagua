import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

const resources = {
  es: {
    translation: {
      // Navigation
      nav: {
        home: 'Inicio',
        services: 'Géneros',
        instruments: 'Instrumentos musicales',
        fashion: 'Moda heavy metal',
        form: 'Compra',
        contact: 'Contacto',
        language: 'Idioma',
        theme: 'Tema'
      },
      categories: {
        aros: 'Aros',
        brazaletes: 'Brazaletes',
        gargantillas: 'Gargantillas',
        anillos: 'Anillos',
        lentes: 'Lentes',
        bolsos_billeteras: 'Bolsos y Billeteras',
        ninas: 'Niñas',
        sale: 'Sale',
        otros: 'Otros'
      },
      // Home
      home: {
        title: 'Bienvenido a MetalRock Store',
        subtitle: 'Tu tienda con música, instrumentos y mercancía para todo metalero 🤘',
        cta: 'Explorar géneros'
      },
      // Services
      services: {
        title: 'Nuestros Géneros',
        development: {
          title: 'Heavy Metal',
          description: 'El clásico del metal. Guitarras pesadas, riffs potentes y voces que cimbraban estadios.'
        },
        design: {
          title: 'Symphonic Metal',
          description: 'Épica y orquesta. Metal con elementos sinfónicos, voces operísticas y atmósferas majestuosas.'
        },
        consulting: {
          title: 'Rock Alternativo',
          description: 'Lo experimental. Desde punk rock hasta rock progresivo, géneros que rompen esquemas.'
        }
      },
      // Form
      form: {
        title: 'Carrito de Compra',
        name: 'Nombre',
        email: 'Correo Electrónico',
        phone: 'Teléfono',
        message: 'Comentarios/Productos',
        submit: 'Completar Compra',
        cancel: 'Cancelar',
        success: 'Compra registrada correctamente'
      },
      // View Data
      viewData: {
        title: 'Compras Realizadas',
        noData: 'No hay compras registradas',
        delete: 'Eliminar',
        clear: 'Limpiar todo'
      },
      // Contact
      contact: {
        title: 'Contáctanos',
        description: 'Estamos aquí para rockear contigo',
        address: 'Dirección',
        phone: 'Teléfono',
        email: 'Correo'
      },
      // Footer
      footer: {
        copyright: '© 2024 MetalRock Store. Todos los derechos reservados. Keep Rocking!'
      }
    }
  },
  en: {
    translation: {
      // Navigation
      nav: {
        home: 'Home',
        services: 'Genres',
        instruments: 'Musical Instruments',
        fashion: 'Heavy Metal Fashion',
        form: 'Buy',
        contact: 'Contact',
        language: 'Language',
        theme: 'Theme'
      },
      categories: {
        aros: 'Earrings',
        brazaletes: 'Bracelets',
        gargantillas: 'Necklaces',
        anillos: 'Rings',
        lentes: 'Glasses',
        bolsos_billeteras: 'Bags & Wallets',
        ninas: 'Girls',
        sale: 'Sale',
        otros: 'Other'
      },
      // Home
      home: {
        title: 'Welcome to MetalRock Store',
        subtitle: 'Your store with music, instruments and merchandise for all metalheads 🤘',
        cta: 'Explore genres'
      },
      // Services
      services: {
        title: 'Our Genres',
        development: {
          title: 'Heavy Metal',
          description: 'The metal classic. Heavy guitars, powerful riffs and voices that shook stadiums.'
        },
        design: {
          title: 'Symphonic Metal',
          description: 'Epic and orchestra. Metal with symphonic elements, operatic voices and majestic atmospheres.'
        },
        consulting: {
          title: 'Alternative Rock',
          description: 'The experimental. From punk rock to progressive rock, genres that break the rules.'
        }
      },
      // Form
      form: {
        title: 'Shopping Cart',
        name: 'Name',
        email: 'Email',
        phone: 'Phone',
        message: 'Comments/Products',
        submit: 'Complete Purchase',
        cancel: 'Cancel',
        success: 'Purchase recorded successfully'
      },
      // View Data
      viewData: {
        title: 'Purchases Made',
        noData: 'No purchases recorded',
        delete: 'Delete',
        clear: 'Clear all'
      },
      // Contact
      contact: {
        title: 'Contact Us',
        description: 'We are here to rock with you',
        address: 'Address',
        phone: 'Phone',
        email: 'Email'
      },
      // Footer
      footer: {
        copyright: '© 2024 MetalRock Store. All rights reserved. Keep Rocking!'
      }
    }
  }
}

i18n.use(initReactI18next).init({
  resources,
  lng: localStorage.getItem('language') || 'es',
  fallbackLng: 'es',
  interpolation: {
    escapeValue: false
  }
})

export default i18n
