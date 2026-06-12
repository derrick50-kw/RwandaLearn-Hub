import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useApp } from '../store/AppContext'
import { authApi } from '../services/api'

const ROLE_ROUTES: Record<string, string> = {
  student: '/student-dashboard',
  teacher: '/teacher-dashboard',
  classTeacher: '/class-teacher-dashboard',
  admin: '/admin-dashboard',
  parent: '/parent-portal',
}

export default function Login() {
  const { t, theme, toggleTheme, setAuth } = useApp()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '', role: 'student' })
  const [showPwd, setShowPwd] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const set = (k: string, v: string) => { setForm(p => ({ ...p, [k]: v })); setError('') }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const res = await authApi.login({ email: form.email, password: form.password, role: form.role })
      setAuth(res.user, res.accessToken)
      navigate(ROLE_ROUTES[res.user.role] || '/student-dashboard')
    } catch (err: any) {
      setError(err.message || 'Login failed. Please check your credentials.')
    } finally {
      setLoading(false)
    }
  }

  const fillDemo = (email: string, role: string) => {
    setForm({ email, password: 'demo123', role })
    setError('')
  }

  return (
    <div className="min-h-screen bg-bg-light dark:bg-bg-dark flex items-center justify-center p-4">
      <div className="w-full max-w-4xl bg-white dark:bg-card-dark rounded-3xl shadow-2xl overflow-hidden grid lg:grid-cols-2 animate-fadeIn">

        {/* Left Panel */}
        <div className="hero-gradient p-10 flex flex-col justify-between text-white relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 right-0 w-40 h-40 rounded-full bg-white/5 translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-10 left-5 w-24 h-24 rounded-full bg-gold/15 animate-float" />
          </div>
          <div className="relative z-10">
            <Link to="/" className="flex items-center gap-2.5 mb-10">
              <div className="h-10 w-10 rounded-xl bg-white/20 flex items-center justify-center font-black text-sm">RL</div>
              <div>
                <p className="font-extrabold text-white">RwandaLearn Hub</p>
                <p className="text-xs text-gold">E-Learning Platform</p>
              </div>
            </Link>
            <h2 className="text-3xl font-black mb-3">{t('welcome_back')} 👋</h2>
            <p className="text-white/75 text-sm leading-relaxed mb-8">
              Sign in to access your personalized learning dashboard, courses, exams, and more.
            </p>
            <div className="space-y-3">
              {[
                { icon: '📚', text: 'Access 1,200+ courses & resources' },
                { icon: '📊', text: 'Track your learning progress' },
                { icon: '🏆', text: 'Earn verified certificates' },
              ].map(i => (
                <div key={i.text} className="flex items-center gap-3 text-sm text-white/80">
                  <span>{i.icon}</span>{i.text}
                </div>
              ))}
            </div>

            {/* Quick demo fill buttons */}
            <div className="mt-8 space-y-2">
              <p className="text-xs text-white/50 uppercase tracking-wider font-semibold">Quick Demo Login</p>
              {[
                { label: '🎓 Student', email: 'student@demo.rw', role: 'student' },
                { label: '👨🏫 Teacher', email: 'teacher@demo.rw', role: 'teacher' },
                { label: '🏫 Admin', email: 'admin@rwandalearn.rw', role: 'admin' },
                { label: '👨👩👧 Parent', email: 'parent@demo.rw', role: 'parent' },
              ].map(d => (
                <button key={d.role} type="button" onClick={() => fillDemo(d.email, d.role)}
                  className="w-full text-left px-3 py-2 bg-white/10 hover:bg-white/20 rounded-xl text-sm text-white/80 hover:text-white transition-all">
                  {d.label} — <span className="text-white/50 text-xs">{d.email}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="relative z-10 text-sm text-white/60 mt-6">
            Don't have an account?{' '}
            <Link to="/register" className="text-gold font-semibold hover:underline">{t('create_account')}</Link>
          </div>
        </div>

        {/* Right Form */}
        <div className="p-8 sm:p-10 overflow-y-auto">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-black text-gray-800 dark:text-white">{t('sign_in')}</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Enter your credentials to continue</p>
            </div>
            <button onClick={toggleTheme} className="h-9 w-9 rounded-xl hover:bg-gray-100 dark:hover:bg-white/10 flex items-center justify-center transition-all text-lg">
              {theme === 'dark' ? '☀️' : '🌙'}
            </button>
          </div>

          {/* Error */}
          {error && (
            <div className="mb-4 p-3 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-xl flex items-center gap-2">
              <span className="text-red-500 text-lg">⚠️</span>
              <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
            </div>
          )}

          <form onSubmit={submit} className="space-y-4">
            {/* Role selector */}
            <div>
              <label className="label">Login as</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { v: 'student', l: 'Student', i: '🎓' },
                  { v: 'teacher', l: 'Teacher', i: '👨🏫' },
                  { v: 'parent', l: 'Parent', i: '👨👩👧' },
                ].map(r => (
                  <button type="button" key={r.v} onClick={() => set('role', r.v)}
                    className={`flex flex-col items-center gap-1 p-3 rounded-xl border-2 text-sm font-medium transition-all
                      ${form.role === r.v ? 'border-primary-blue bg-primary-blue/5 text-primary-blue dark:border-light-blue dark:text-light-blue' : 'border-gray-200 dark:border-border-dark text-gray-500 hover:border-gray-300'}`}>
                    <span>{r.i}</span><span className="text-xs">{r.l}</span>
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-2 mt-2">
                {[
                  { v: 'classTeacher', l: 'Class Teacher', i: '📋' },
                  { v: 'admin', l: 'Admin', i: '🏫' },
                ].map(r => (
                  <button type="button" key={r.v} onClick={() => set('role', r.v)}
                    className={`flex items-center justify-center gap-2 p-3 rounded-xl border-2 text-sm font-medium transition-all
                      ${form.role === r.v ? 'border-primary-blue bg-primary-blue/5 text-primary-blue dark:border-light-blue dark:text-light-blue' : 'border-gray-200 dark:border-border-dark text-gray-500 hover:border-gray-300'}`}>
                    <span>{r.i}</span><span className="text-xs">{r.l}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="label">Email Address</label>
              <input
                type="email"
                value={form.email}
                onChange={e => set('email', e.target.value)}
                className="input"
                placeholder="you@example.com"
                required
                autoComplete="email"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="label !mb-0">Password</label>
                <Link to="/forgot-password" className="text-xs text-primary-blue dark:text-light-blue hover:underline">
                  {t('forgot_password')}
                </Link>
              </div>
              <div className="relative">
                <input
                  type={showPwd ? 'text' : 'password'}
                  value={form.password}
                  onChange={e => set('password', e.target.value)}
                  className="input pr-10"
                  placeholder="••••••••"
                  required
                  autoComplete="current-password"
                />
                <button type="button" onClick={() => setShowPwd(!showPwd)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-sm">
                  {showPwd ? '🙈' : '👁'}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full py-3.5 justify-center text-base disabled:opacity-70 disabled:cursor-not-allowed">
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="h-4 w-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                  Signing in...
                </span>
              ) : `${t('sign_in')} →`}
            </button>
          </form>

          <p className="mt-5 text-center text-sm text-gray-500 dark:text-gray-400">
            New to RwandaLearn?{' '}
            <Link to="/register" className="text-primary-blue dark:text-light-blue font-semibold hover:underline">
              {t('create_account')}
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
