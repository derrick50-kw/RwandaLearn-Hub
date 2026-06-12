import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useApp } from '../store/AppContext'

const langOptions = [
  { code: 'en', label: 'EN', full: 'English' },
  { code: 'rw', label: 'RW', full: 'Kinyarwanda' },
  { code: 'fr', label: 'FR', Français: 'Français' },
]

export default function Navbar() {
  const { theme, toggleTheme, lang, setLang, t } = useApp()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [langOpen, setLangOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => { setOpen(false) }, [location])

  const navLinks = [
    { label: t('home'), href: '/' },
    { label: t('about'), href: '/#about' },
    { label: t('courses'), href: '/#courses' },
    { label: t('features'), href: '/#features' },
    { label: t('contact'), href: '/#contact' },
  ]

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/95 dark:bg-card-dark/95 backdrop-blur-md shadow-md' : 'bg-white dark:bg-card-dark'} border-b border-gray-100 dark:border-border-dark`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 flex-shrink-0">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-primary-blue to-light-blue flex items-center justify-center shadow-md">
            <span className="text-white font-black text-sm">RL</span>
          </div>
          <div className="hidden sm:block">
            <span className="font-extrabold text-primary-blue dark:text-white text-base leading-none block">RwandaLearn</span>
            <span className="text-xs font-medium text-gold leading-none">HUB</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map(l => (
            <a key={l.label} href={l.href}
              className="px-3 py-2 text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-primary-blue dark:hover:text-white hover:bg-gray-50 dark:hover:bg-white/10 rounded-lg transition-all">
              {l.label}
            </a>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          {/* Lang Selector */}
          <div className="relative">
            <button onClick={() => setLangOpen(!langOpen)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-200 dark:border-border-dark text-xs font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-white/10 transition-all">
              <span>🌐</span>
              <span>{lang.toUpperCase()}</span>
              <span className="text-[10px]">▾</span>
            </button>
            {langOpen && (
              <div className="absolute right-0 top-full mt-1 w-36 bg-white dark:bg-card-dark rounded-xl shadow-xl border border-gray-100 dark:border-border-dark overflow-hidden z-50 animate-fadeIn">
                {[{code:'en',label:'🇬🇧 English'},{code:'rw',label:'🇷🇼 Kinyarwanda'},{code:'fr',label:'🇫🇷 Français'}].map(o => (
                  <button key={o.code} onClick={() => { setLang(o.code as any); setLangOpen(false) }}
                    className={`w-full text-left px-4 py-2.5 text-sm transition-colors hover:bg-gray-50 dark:hover:bg-white/10 ${lang === o.code ? 'text-primary-blue dark:text-light-blue font-semibold' : 'text-gray-700 dark:text-gray-300'}`}>
                    {o.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Theme Toggle */}
          <button onClick={toggleTheme}
            className="h-9 w-9 rounded-xl flex items-center justify-center hover:bg-gray-100 dark:hover:bg-white/10 transition-all text-gray-600 dark:text-gray-300">
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>

          <div className="hidden lg:flex items-center gap-2">
            <Link to="/login" className="btn-secondary py-2 px-4 text-sm">{t('login')}</Link>
            <Link to="/register" className="btn-primary py-2 px-4 text-sm">{t('register')}</Link>
          </div>

          {/* Mobile Burger */}
          <button onClick={() => setOpen(!open)}
            className="lg:hidden h-9 w-9 flex flex-col items-center justify-center gap-1.5 rounded-xl hover:bg-gray-100 dark:hover:bg-white/10 transition-all">
            <span className={`block h-0.5 w-5 bg-gray-700 dark:bg-gray-300 rounded transition-all ${open ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block h-0.5 w-5 bg-gray-700 dark:bg-gray-300 rounded transition-all ${open ? 'opacity-0' : ''}`} />
            <span className={`block h-0.5 w-5 bg-gray-700 dark:bg-gray-300 rounded transition-all ${open ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="lg:hidden bg-white dark:bg-card-dark border-t border-gray-100 dark:border-border-dark px-4 py-4 space-y-1 animate-slideUp">
          {navLinks.map(l => (
            <a key={l.label} href={l.href}
              className="block px-4 py-3 text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-white/10 rounded-xl transition-all">
              {l.label}
            </a>
          ))}
          <div className="flex gap-2 pt-3">
            <Link to="/login" className="btn-secondary flex-1 justify-center">{t('login')}</Link>
            <Link to="/register" className="btn-primary flex-1 justify-center">{t('register')}</Link>
          </div>
        </div>
      )}
    </header>
  )
}
