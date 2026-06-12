import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useApp } from '../store/AppContext'

interface SidebarItem { icon: string; label: string; href: string; badge?: number }

interface DashLayoutProps {
  children: React.ReactNode
  sidebar: SidebarItem[]
  role: string
  user: { name: string; role: string; avatar: string; school?: string }
  activePage: string
  onPageChange: (page: string) => void
}

export default function DashLayout({ children, sidebar, role, user, activePage, onPageChange }: DashLayoutProps) {
  const { theme, toggleTheme, lang, setLang, t } = useApp()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [notifOpen, setNotifOpen] = useState(false)

  const notifications = [
    { text: 'New assignment posted in Mathematics', time: '5 min ago', icon: '📝' },
    { text: 'Physics exam scheduled for tomorrow 9AM', time: '1 hr ago', icon: '📅' },
    { text: 'Your quiz result is available', time: '3 hrs ago', icon: '🏆' },
    { text: 'Live class starting in 15 minutes', time: '15 min ago', icon: '📹' },
  ]

  return (
    <div className="dash-layout">
      {/* Mobile Overlay */}
      {sidebarOpen && <div className="mobile-overlay" onClick={() => setSidebarOpen(false)} />}

      {/* Sidebar */}
      <aside className={`dash-sidebar w-64 fixed lg:relative lg:translate-x-0 h-full z-50 transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-5 border-b border-white/10">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-light-blue to-primary-blue flex items-center justify-center font-black text-white text-sm">RL</div>
              <div>
                <p className="font-extrabold text-white text-sm">RwandaLearn</p>
                <p className="text-[10px] text-gold">HUB — {role}</p>
              </div>
            </Link>
          </div>

          {/* User Profile */}
          <div className="p-4 border-b border-white/10">
            <div className="flex items-center gap-3 p-3 bg-white/10 rounded-xl">
              <div className="avatar h-10 w-10 text-sm flex-shrink-0">{user.avatar}</div>
              <div className="min-w-0">
                <p className="text-white font-semibold text-sm truncate">{user.name}</p>
                <p className="text-white/50 text-xs truncate">{user.school || user.role}</p>
              </div>
            </div>
          </div>

          {/* Nav Items */}
          <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
            {sidebar.map(item => (
              <button key={item.href} onClick={() => { onPageChange(item.href); setSidebarOpen(false) }}
                className={`w-full text-left ${activePage === item.href ? 'sidebar-item-active' : 'sidebar-item'}`}>
                <span className="text-base flex-shrink-0">{item.icon}</span>
                <span className="flex-1 text-sm">{item.label}</span>
                {item.badge && <span className="h-5 px-1.5 rounded-full bg-red-500 text-white text-xs font-bold">{item.badge}</span>}
              </button>
            ))}
          </nav>

          {/* Bottom */}
          <div className="p-3 border-t border-white/10 space-y-1">
            <button onClick={toggleTheme} className="sidebar-item w-full text-left">
              <span>{theme === 'dark' ? '☀️' : '🌙'}</span>
              <span className="text-sm">{theme === 'dark' ? t('light_mode') : t('dark_mode')}</span>
            </button>
            <Link to="/login" className="sidebar-item w-full flex">
              <span>🚪</span><span className="text-sm">{t('logout')}</span>
            </Link>
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="dash-content">
        {/* Topbar */}
        <header className="dash-topbar">
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="lg:hidden btn-ghost p-2 -ml-2">
            <span className="text-xl">☰</span>
          </button>

          {/* Search */}
          <div className="flex-1 max-w-sm">
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">🔍</span>
              <input className="w-full pl-9 pr-4 py-2 text-sm rounded-xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-border-dark focus:border-primary-blue outline-none text-gray-700 dark:text-gray-300 placeholder:text-gray-400 transition-all" placeholder={t('search')} />
            </div>
          </div>

          <div className="ml-auto flex items-center gap-2">
            {/* Language */}
            <select value={lang} onChange={e => setLang(e.target.value as any)} className="text-xs border border-gray-200 dark:border-border-dark rounded-lg px-2 py-1.5 bg-transparent text-gray-600 dark:text-gray-400 cursor-pointer outline-none hover:border-primary-blue transition-all">
              <option value="en">🇬🇧 EN</option>
              <option value="rw">🇷🇼 RW</option>
              <option value="fr">🇫🇷 FR</option>
            </select>

            {/* Theme */}
            <button onClick={toggleTheme} className="h-9 w-9 rounded-xl hover:bg-gray-100 dark:hover:bg-white/10 flex items-center justify-center text-base transition-all">
              {theme === 'dark' ? '☀️' : '🌙'}
            </button>

            {/* Notifications */}
            <div className="relative">
              <button onClick={() => setNotifOpen(!notifOpen)} className="relative h-9 w-9 rounded-xl hover:bg-gray-100 dark:hover:bg-white/10 flex items-center justify-center text-base transition-all">
                🔔
                <span className="notif-dot">4</span>
              </button>
              {notifOpen && (
                <div className="absolute right-0 top-full mt-2 w-80 bg-white dark:bg-card-dark rounded-2xl shadow-2xl border border-gray-100 dark:border-border-dark z-50 overflow-hidden animate-fadeIn">
                  <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 dark:border-border-dark">
                    <span className="font-semibold text-gray-800 dark:text-white text-sm">Notifications</span>
                    <span className="badge-red">4 new</span>
                  </div>
                  <div className="max-h-72 overflow-y-auto">
                    {notifications.map((n, i) => (
                      <div key={i} className="flex items-start gap-3 px-4 py-3 hover:bg-gray-50 dark:hover:bg-white/5 border-b border-gray-50 dark:border-border-dark/50 cursor-pointer transition-colors">
                        <span className="text-xl flex-shrink-0">{n.icon}</span>
                        <div className="min-w-0">
                          <p className="text-sm text-gray-700 dark:text-gray-300 leading-snug">{n.text}</p>
                          <p className="text-xs text-gray-400 mt-0.5">{n.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="px-4 py-2.5 text-center">
                    <button className="text-xs text-primary-blue dark:text-light-blue font-medium hover:underline">View all notifications</button>
                  </div>
                </div>
              )}
            </div>

            {/* Avatar */}
            <div className="avatar h-9 w-9 text-xs cursor-pointer">{user.avatar}</div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto bg-bg-light dark:bg-bg-dark">
          {children}
        </main>
      </div>
    </div>
  )
}
