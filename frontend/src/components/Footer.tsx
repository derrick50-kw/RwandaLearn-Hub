import React from 'react'
import { Link } from 'react-router-dom'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="bg-sidebar text-white">
      <div className="max-w-7xl mx-auto px-6 pt-14 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 mb-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-primary-blue to-light-blue flex items-center justify-center shadow-md">
                <span className="text-white font-black text-sm">RL</span>
              </div>
              <div>
                <p className="font-extrabold text-white text-base">RwandaLearn Hub</p>
                <p className="text-xs text-gold">E-Learning Platform</p>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed mb-5">
              A modern, REB-aligned e-learning platform designed for Rwanda's secondary schools and TVET institutions. Empowering students, teachers, and administrators across the country.
            </p>
            <div className="flex items-center gap-3 p-3 bg-gold/10 rounded-xl border border-gold/20 w-fit">
              <span className="text-gold text-lg">📱</span>
              <div>
                <p className="text-xs text-slate-400">USSD Access</p>
                <p className="text-white font-bold text-sm tracking-wide">*134#</p>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm">Quick Links</h4>
            <ul className="space-y-2.5">
              {['Home','About Us','Courses','Features','Contact Us'].map(l => (
                <li key={l}><a href="#" className="text-sm text-slate-400 hover:text-white transition-colors flex items-center gap-1.5 group"><span className="text-light-blue group-hover:translate-x-1 transition-transform inline-block">›</span>{l}</a></li>
              ))}
            </ul>
          </div>

          {/* Portals */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm">Portals</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'Student Portal', href: '/student-dashboard' },
                { label: 'Teacher Portal', href: '/teacher-dashboard' },
                { label: 'Parent Portal', href: '/parent-portal' },
                { label: 'Admin Dashboard', href: '/admin-dashboard' },
                { label: 'Class Teacher', href: '/class-teacher-dashboard' },
              ].map(l => (
                <li key={l.label}><Link to={l.href} className="text-sm text-slate-400 hover:text-white transition-colors flex items-center gap-1.5 group"><span className="text-gold group-hover:translate-x-1 transition-transform inline-block">›</span>{l.label}</Link></li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm">Contact Info</h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2"><span className="text-light-blue mt-0.5">📍</span><span>KG 123 St, Kigali, Rwanda</span></li>
              <li className="flex items-start gap-2"><span className="text-light-blue mt-0.5">📞</span><span>+250 788 000 000</span></li>
              <li className="flex items-start gap-2"><span className="text-light-blue mt-0.5">✉️</span><span>support@rwandalearn.rw</span></li>
              <li className="flex items-start gap-2"><span className="text-light-blue mt-0.5">🌐</span><span>www.rwandalearn.rw</span></li>
            </ul>
            <div className="flex gap-2 mt-5">
              {['𝕏','f','in','▶','📸'].map((icon, i) => (
                <a key={i} href="#" className="h-8 w-8 rounded-lg bg-white/10 hover:bg-light-blue flex items-center justify-center text-sm transition-all hover:scale-110">
                  {icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {year} RwandaLearn Hub. All rights reserved. Built for Rwanda Schools.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <span>•</span>
            <a href="#" className="hover:text-white transition-colors">Terms & Conditions</a>
            <span>•</span>
            <a href="#" className="hover:text-white transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
