import React, { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { useApp } from '../store/AppContext'
import DownloadAppCard from '../components/DownloadAppCard'


const stats = [
  { icon: '🎓', value: '50,000+', key: 'students' },
  { icon: '👨‍🏫', value: '2,500+', key: 'teachers' },
  { icon: '🏫', value: '480+', key: 'schools' },
  { icon: '📚', value: '1,200+', key: 'courses_count' },
]

const features = [
  { icon: '📹', title: 'Live Classes', desc: 'Interactive real-time video lessons with teachers across Rwanda.' },
  { icon: '📝', title: 'Online Exams', desc: 'Secure, timed exams with automatic grading and instant results.' },
  { icon: '🏆', title: 'Certificates', desc: 'Verified digital certificates upon course and exam completion.' },
  { icon: '📱', title: 'Mobile First', desc: 'Fully responsive — learn from any device, anywhere in Rwanda.' },
  { icon: '🤖', title: 'AI Assistant', desc: 'Smart AI tutor available 24/7 to help with questions and revision.' },
  { icon: '📊', title: 'Analytics', desc: 'Real-time performance tracking for students, teachers, and admins.' },
  { icon: '🌐', title: 'Multilingual', desc: 'Full support for English, Kinyarwanda, and Français.' },
  { icon: '📲', title: 'USSD Access', desc: 'Access basic features via *134# even without internet.' },
]

const courses = [
  { level: "O'Level", count: 12, color: 'from-blue-500 to-blue-700', icon: '📗', desc: 'S1–S3 REB Curriculum' },
  { level: "A'Level", count: 8, color: 'from-purple-500 to-purple-700', icon: '📘', desc: 'S4–S6 Advanced Subjects' },
  { level: 'TVET', count: 15, color: 'from-orange-500 to-red-600', icon: '🔧', desc: 'Technical & Vocational' },
]

const testimonials = [
  { name: 'Amara Uwimana', role: 'S4 Student, GS Kigali', avatar: 'AU', text: 'RwandaLearn Hub transformed how I study. The live classes and quizzes helped me pass my exams with distinction!', rating: 5 },
  { name: 'Jean-Paul Habimana', role: 'Mathematics Teacher', avatar: 'JH', text: 'Managing exams, uploading materials, and tracking student performance has never been this easy. Excellent platform!', rating: 5 },
  { name: 'Grace Mukamana', role: 'Parent', avatar: 'GM', text: 'I can monitor my daughter\'s progress and pay fees online. The platform gives me peace of mind as a parent.', rating: 5 },
  { name: 'Eric Nshimiyimana', role: 'TVET Student', avatar: 'EN', text: 'The TVET courses are practical and well-structured. I completed my ICT certification entirely online!', rating: 5 },
]

const roles = [
  { title: 'Students', icon: '🎓', desc: 'Access courses, take exams, download resources, join live classes', href: '/student-dashboard', color: 'from-blue-500 to-primary-blue' },
  { title: 'Teachers', icon: '👨‍🏫', desc: 'Upload lessons, create quizzes, manage exams, track student progress', href: '/teacher-dashboard', color: 'from-green-500 to-teal-600' },
  { title: 'Administrators', icon: '🏫', desc: 'Full school management, analytics, reports, and announcements', href: '/admin-dashboard', color: 'from-purple-500 to-purple-700' },
  { title: 'Parents', icon: '👨‍👩‍👧', desc: 'Monitor performance, pay fees, communicate with teachers', href: '/parent-portal', color: 'from-orange-400 to-orange-600' },
]

export default function Landing() {
  const { t } = useApp()
  const observerRef = useRef<IntersectionObserver | null>(null)

  useEffect(() => {
    observerRef.current = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') })
    }, { threshold: 0.1 })
    document.querySelectorAll('.animate-on-scroll').forEach(el => observerRef.current?.observe(el))
    return () => observerRef.current?.disconnect()
  }, [])

  return (
    <div className="min-h-screen bg-bg-light dark:bg-bg-dark">
      <Navbar />

      {/* Hero */}
      <section className="hero-gradient min-h-screen flex items-center relative overflow-hidden pt-16">
        {/* BG decorations */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 right-10 w-72 h-72 rounded-full bg-white/5 animate-float" />
          <div className="absolute bottom-20 left-10 w-48 h-48 rounded-full bg-gold/10 animate-float" style={{animationDelay:'1.5s'}} />
          <div className="absolute top-1/2 right-1/3 w-32 h-32 rounded-full bg-light-blue/10 animate-float" style={{animationDelay:'0.8s'}} />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 grid lg:grid-cols-2 gap-12 items-center relative z-10">
          <div className="text-white animate-slideLeft">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 border border-white/25 text-sm font-medium mb-6 backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />
              🇷🇼 Rwanda Secondary & TVET E-Learning Platform
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight mb-2">
              {t('hero_title')}
            </h1>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight mb-6">
              <span className="gradient-text">{t('hero_sub')}</span>
            </h1>
            <p className="text-white/80 text-lg leading-relaxed mb-8 max-w-xl">{t('hero_desc')}</p>
            <div className="flex flex-wrap gap-4 mb-10">
              <Link to="/register" className="btn-gold text-base px-8 py-3.5 shadow-xl hover:scale-105 transition-transform">
                🚀 {t('get_started')}
              </Link>
              <a href="#features" className="px-8 py-3.5 rounded-xl border-2 border-white/40 text-white font-semibold text-base hover:bg-white/10 transition-all">
                {t('learn_more')} →
              </a>
            </div>
            {/* Quick role access */}
            <div className="flex flex-wrap gap-2">
              {[{label:'Student Login',href:'/student-dashboard'},{label:'Teacher Portal',href:'/teacher-dashboard'},{label:'Admin Access',href:'/admin-dashboard'}].map(r => (
                <Link key={r.label} to={r.href} className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm font-medium text-white/80 hover:text-white transition-all backdrop-blur-sm">
                  {r.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Hero Visual */}
          <div className="relative animate-fadeIn hidden lg:block">
            <div className="glass-hero p-6 shadow-2xl">
              {/* Mock Dashboard Preview */}
              <div className="bg-white/10 rounded-xl p-4 mb-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-gold to-yellow-600 flex items-center justify-center text-lg">📊</div>
                  <div>
                    <p className="text-white font-semibold text-sm">Student Dashboard</p>
                    <p className="text-white/60 text-xs">Amara Uwimana — S5 PCM</p>
                  </div>
                  <span className="ml-auto badge-green text-xs">Active</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {[{v:'87%',l:'Progress'},{v:'A+',l:'Last Exam'},{v:'12',l:'Courses'}].map(s => (
                    <div key={s.l} className="bg-white/10 rounded-lg p-3 text-center">
                      <p className="text-white font-bold text-lg">{s.v}</p>
                      <p className="text-white/60 text-xs">{s.l}</p>
                    </div>
                  ))}
                </div>
              </div>
              {/* Live class card */}
              <div className="bg-red-500/20 border border-red-400/30 rounded-xl p-4 mb-4 flex items-center gap-3">
                <span className="h-3 w-3 rounded-full bg-red-400 animate-pulse" />
                <div className="flex-1">
                  <p className="text-white font-medium text-sm">Mathematics — Live Now</p>
                  <p className="text-white/60 text-xs">Mrs. Uwase • 45 students joined</p>
                </div>
                <button className="px-3 py-1.5 bg-red-500 text-white rounded-lg text-xs font-semibold hover:bg-red-600 transition-colors">Join</button>
              </div>
              {/* Upcoming */}
              <div className="space-y-2">
                {[{s:'Physics Quiz',t:'Today 2:00 PM',c:'bg-blue-500/20'},{s:'Chemistry Exam',t:'Tomorrow 9:00 AM',c:'bg-purple-500/20'}].map(i => (
                  <div key={i.s} className={`${i.c} rounded-lg p-3 flex items-center gap-3`}>
                    <span className="text-white/70 text-xs">📅</span>
                    <div className="flex-1">
                      <p className="text-white text-xs font-medium">{i.s}</p>
                      <p className="text-white/50 text-xs">{i.t}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-white dark:bg-card-dark border-y border-gray-100 dark:border-border-dark">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map(s => (
            <div key={s.key} className="text-center animate-on-scroll">
              <div className="text-3xl mb-2">{s.icon}</div>
              <p className="text-3xl font-black text-primary-blue dark:text-light-blue">{s.value}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400 font-medium mt-1">{t(s.key)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Education Levels */}
      <section id="courses" className="section bg-bg-light dark:bg-bg-dark">
        <div className="container-main">
          <div className="text-center mb-12 animate-on-scroll">
            <span className="badge-blue text-sm px-4 py-1.5 mb-3 inline-block">Education Levels</span>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-800 dark:text-white mb-3">Curriculum We Cover</h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">Aligned with the Rwanda Education Board (REB) curriculum across all levels.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {courses.map(c => (
              <div key={c.level} className="card-hover group animate-on-scroll">
                <div className={`h-28 rounded-xl bg-gradient-to-br ${c.color} flex items-center justify-center text-5xl mb-5 group-hover:scale-105 transition-transform shadow-md`}>
                  {c.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-1">{c.level}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">{c.desc}</p>
                <div className="flex items-center justify-between">
                  <span className="badge-blue">{c.count} Subjects</span>
                  <Link to="/register" className="text-sm font-semibold text-primary-blue dark:text-light-blue hover:underline">Explore →</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="section bg-white dark:bg-card-dark">
        <div className="container-main">
          <div className="text-center mb-12 animate-on-scroll">
            <span className="badge-gold text-sm px-4 py-1.5 mb-3 inline-block">Platform Features</span>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-800 dark:text-white mb-3">Everything You Need to Learn</h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">Powerful tools designed for Rwanda's education system.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {features.map((f, i) => (
              <div key={f.title} className="card-hover group animate-on-scroll" style={{animationDelay:`${i*0.08}s`}}>
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform inline-block">{f.icon}</div>
                <h3 className="font-bold text-gray-800 dark:text-white mb-2">{f.title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portal Roles */}
      <section className="section bg-gradient-to-br from-primary-blue to-[#0D47A1]">
        <div className="container-main">
          <div className="text-center mb-12 animate-on-scroll">
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-3">Choose Your Portal</h2>
            <p className="text-white/70 max-w-xl mx-auto">Dedicated dashboards for every role in the education system.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {roles.map((r, i) => (
              <Link to={r.href} key={r.title}
                className="glass-hero p-6 hover:bg-white/20 transition-all group cursor-pointer animate-on-scroll"
                style={{animationDelay:`${i*0.1}s`}}>
                <div className={`h-14 w-14 rounded-2xl bg-gradient-to-br ${r.color} flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform shadow-lg`}>
                  {r.icon}
                </div>
                <h3 className="text-white font-bold text-lg mb-2">{r.title}</h3>
                <p className="text-white/65 text-sm leading-relaxed">{r.desc}</p>
                <span className="mt-4 inline-block text-gold text-sm font-semibold group-hover:translate-x-1 transition-transform">Access Portal →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section bg-bg-light dark:bg-bg-dark">
        <div className="container-main">
          <div className="text-center mb-12 animate-on-scroll">
            <span className="badge-purple text-sm px-4 py-1.5 mb-3 inline-block">Testimonials</span>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-800 dark:text-white mb-3">Trusted by the Rwanda Education Community</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {testimonials.map((t, i) => (
              <div key={t.name} className="card-hover animate-on-scroll" style={{animationDelay:`${i*0.1}s`}}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="avatar h-11 w-11 text-sm flex-shrink-0">{t.avatar}</div>
                  <div>
                    <p className="font-semibold text-gray-800 dark:text-white text-sm">{t.name}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{t.role}</p>
                  </div>
                </div>
                <div className="flex gap-0.5 mb-3">
                  {Array(t.rating).fill(0).map((_, i) => <span key={i} className="text-gold text-sm">★</span>)}
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 italic leading-relaxed">"{t.text}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Download App */}
      <DownloadAppCard />

      {/* CTA */}
      <section id="contact" className="section bg-white dark:bg-card-dark">

        <div className="container-main">
          <div className="bg-gradient-to-br from-primary-blue to-light-blue rounded-3xl p-10 sm:p-16 text-center text-white relative overflow-hidden animate-on-scroll">
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-white/5 translate-x-1/3 -translate-y-1/3" />
              <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-gold/10 -translate-x-1/4 translate-y-1/4" />
            </div>
            <div className="relative z-10">
              <h2 className="text-3xl sm:text-4xl font-black mb-4">Ready to Transform Learning in Rwanda? 🇷🇼</h2>
              <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto">Join 50,000+ students and 2,500+ teachers already using RwandaLearn Hub.</p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Link to="/register" className="btn-gold text-base px-10 py-4 shadow-xl hover:scale-105 transition-transform">
                  🚀 Start Learning Today
                </Link>
                <a href="mailto:support@rwandalearn.rw" className="px-10 py-4 rounded-xl border-2 border-white/40 text-white font-semibold hover:bg-white/10 transition-all text-base">
                  Contact Us
                </a>
              </div>
              <p className="mt-6 text-white/60 text-sm">USSD: Dial <strong className="text-gold">*134#</strong> for mobile access • No internet required for basic features</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
