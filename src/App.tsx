import { useState, createContext, useContext, useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { I18nextProvider } from 'react-i18next'
import i18n from './i18n'
import Navigation from './components/Navigation'
import Footer from './components/Footer'
import Home from './pages/Home'
import Services from './pages/Services'
import FormPage from './pages/FormPage'
import Contact from './pages/Contact'
import ViewData from './pages/ViewData'
import Instruments from './pages/Instruments'
import Fashion from './pages/Fashion'
import Anillos from './pages/Anillos'
import './App.css'

// Context para tema y idioma
type ThemeContextType = {
  theme: 'light' | 'dark'
  toggleTheme: () => void
}

export const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export const useTheme = () => {
  const context = useContext(ThemeContext)
  if (!context) throw new Error('useTheme must be used within ThemeProvider')
  return context
}

function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('theme')
    return (saved as 'light' | 'dark') || 'light'
  })

  useEffect(() => {
    localStorage.setItem('theme', theme)
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light')
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <I18nextProvider i18n={i18n}>
        <BrowserRouter>
          <div className="app" data-theme={theme}>
            <Navigation />
            <main className="main-content">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/services" element={<Services />} />
                <Route path="/form" element={<FormPage />} />
                <Route path="/view-data" element={<ViewData />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/instruments" element={<Instruments />} />
                <Route path="/fashion" element={<Fashion />} />
                <Route path="/category/anillos" element={<Anillos />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </BrowserRouter>
      </I18nextProvider>
    </ThemeContext.Provider>
  )
}

export default App
