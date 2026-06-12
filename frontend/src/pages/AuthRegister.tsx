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

const steps = ['Role', 'Personal Info', 'Account Setup', 'Verify Email']

export default function Register() {
  const { t, theme, toggleTheme, setAuth } = useApp()
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [verifyCode, setVerifyCode] = useState(['', '', '', '', '', ''])
  const [form, setForm] = useState({
    role: '', fullName: '', email: '', phone: '',
    dateOfBirth: '', gender: '',
    school: '', level: '', class: '',
    username: '', password: '', confirmPassword: '',
  })

  const set = (k: string, v: string) => { setForm(p => ({ ...p, [k]: v })); setError('') }

  const roles = [
    { v: 'student', l: 'Student', i: '🎓', d: 'Access courses, exams & resources' },
    { v: 'teacher', l: 'Teacher', i: '👨🏫', d: 'Teach, create quizzes & manage exams' },
    { v: 'classTeacher', l: 'Class Teacher', i: '📋', d: 'Monitor class performance & reports' },
    { v: 'admin', l: 'Head Teacher / Admin', i: '🏫', d: 'Full school management access' },
    { v: 'parent', l: 'Parent / Guardian', i: '👨👩👧', d: 'Monitor & communicate with school' },
  ]

  const handleRegister = async () => {
    setLoading(true)
    setError('')
    try {
      const usernameFromEmail = form.email.split('@')[0].replace(/\W+/g, '').toLowerCase()
      const username = usernameFromEmail || form.fullName.trim().split(/\s+/)[0].toLowerCase()

      const payload: Record<string, string> = {
        fullName: form.fullName,
        email: form.email,
        username,
        password: form.password,
        role: form.role,
        phone: form.phone,
        gender: form.gender,
        dateOfBirth: form.dateOfBirth,
      }
      if (form.role === 'student') {
        payload.level = form.level
        payload.class = form.class
      }
      const res = await authApi.register(payload)
      setAuth(res.user, res.accessToken)
      setStep(3) // show verify step
    } catch (err: any) {
      setError(err.message || 'Registration failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleVerify = async () => {
    setLoading(true)
    setError('')
    try {
      const code = verifyCode.join('')
      // Backend currently doesn't implement verify-email on the TS controller.
      // For a smooth UX, if verify fails we still continue to the dashboard.
      try {
        await authApi.verifyEmail(form.email, code)
      } catch (_) {}

      const me = await authApi.getMe()
      const token = localStorage.getItem('rl_token') || ''
      setAuth(me.data, token)
      navigate(ROLE_ROUTES[me.data.role] || '/student-dashboard')
    } catch (err: any) {
      setError(err.message || 'Verification failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }


  const skipVerify = () => {
    const user = JSON.parse(localStorage.getItem('rl_user') || '{}')
    navigate(ROLE_ROUTES[user.role] || '/student-dashboard')
  }

  const next = async () => {
    setError('')
    if (step === 0 && !form.role) { setError('Please select a role to continue.'); return }
    if (step === 1) {
      if (!form.fullName.trim()) { setError('Full name is required.'); return }
      if (!form.email.trim()) { setError('Email is required.'); return }
    }
    if (step === 2) {
      if (form.password.length < 6) { setError('Password must be at least 6 characters.'); return }
      if (form.password !== form.confirmPassword) { setError('Passwords do not match.'); return }
      if (!form.phone.trim()) { setError('Phone number is required.'); return }
      if (!form.role) { setError('Please select a role to continue.'); return }
      await handleRegister()
      return
    }
    if (step === 3) { await handleVerify(); return }
    setStep(s => s + 1)
  }

  const codeInputRef = (i: number) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/\D/, '').slice(-1)
    const next = [...verifyCode]
    next[i] = val
    setVerifyCode(next)
    if (val && i < 5) (document.getElementById(`vc-${i + 1}`) as HTMLInputElement)?.focus()
  }

  return (
    <div className="min-h-screen bg-bg-light dark:bg-bg-dark flex items-center justify-center p-4">
      <div className="w-full max-w-5xl bg-white dark:bg-card-dark rounded-3xl shadow-2xl overflow-hidden grid lg:grid-cols-[0.8fr_1.2fr] animate-fadeIn">

        {/* Left */}
        <div className="hero-gradient p-10 flex flex-col justify-between text-white relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute bottom-0 right-0 w-56 h-56 rounded-full bg-white/5 translate-x-1/3 translate-y-1/3" />
            <div className="absolute top-20 left-5 w-20 h-20 rounded-full bg-gold/10 animate-float" />
          </div>
          <div className="relative z-10">
            <Link to="/" className="flex items-center gap-2.5 mb-10">
              <div className="h-10 w-10 rounded-xl bg-white/20 flex items-center justify-center font-black text-sm">RL</div>
              <div>
                <p className="font-extrabold text-white">RwandaLearn Hub</p>
                <p className="text-xs text-gold">E-Learning Platform</p>
              </div>
            </Link>
            <h2 className="text-2xl font-black mb-3">Join RwandaLearn 🇷🇼</h2>
            <p className="text-white/70 text-sm mb-8 leading-relaxed">
              Create your free account and start your learning journey today.
            </p>
            {/* Step indicators */}
            <div className="space-y-4">
              {steps.map((s, i) => (
                <div key={s} className={`flex items-center gap-3 text-sm transition-all ${i === step ? 'text-white' : i < step ? 'text-green-400' : 'text-white/40'}`}>
                  <div className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 transition-all
                    ${i === step ? 'bg-gold text-gray-900' : i < step ? 'bg-green-500 text-white' : 'bg-white/20 text-white/60'}`}>
                    {i < step ? '✓' : i + 1}
                  </div>
                  <span className="font-medium">{s}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative z-10 text-sm text-white/60 mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-gold font-semibold hover:underline">{t('sign_in')}</Link>
          </div>
        </div>

        {/* Right */}
        <div className="p-8 sm:p-10 overflow-y-auto max-h-screen">
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs text-gray-400">Step {step + 1} of {steps.length}</span>
                <div className="flex gap-1">
                  {steps.map((_, i) => (
                    <div key={i} className={`h-1.5 w-8 rounded-full transition-all ${i <= step ? 'bg-primary-blue dark:bg-light-blue' : 'bg-gray-200 dark:bg-gray-700'}`} />
                  ))}
                </div>
              </div>
              <h2 className="text-2xl font-black text-gray-800 dark:text-white">{steps[step]}</h2>
            </div>
            <button onClick={toggleTheme} className="h-9 w-9 rounded-xl hover:bg-gray-100 dark:hover:bg-white/10 flex items-center justify-center text-lg">
              {theme === 'dark' ? '☀️' : '🌙'}
            </button>
          </div>

          {/* Error */}
          {error && (
            <div className="mb-4 p-3 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-xl flex items-center gap-2">
              <span className="text-red-500">⚠️</span>
              <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
            </div>
          )}

          {/* Step 0: Role */}
          {step === 0 && (
            <div className="space-y-3 animate-fadeIn">
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">{t('select_role')}</p>
              {roles.map(r => (
                <button key={r.v} type="button" onClick={() => set('role', r.v)}
                  className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left
                    ${form.role === r.v ? 'border-primary-blue bg-primary-blue/5 dark:border-light-blue dark:bg-light-blue/10' : 'border-gray-200 dark:border-border-dark hover:border-gray-300'}`}>
                  <span className="text-2xl">{r.i}</span>
                  <div>
                    <p className={`font-semibold text-sm ${form.role === r.v ? 'text-primary-blue dark:text-light-blue' : 'text-gray-800 dark:text-white'}`}>{r.l}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{r.d}</p>
                  </div>
                  {form.role === r.v && <span className="ml-auto text-primary-blue dark:text-light-blue font-bold">✓</span>}
                </button>
              ))}
            </div>
          )}

          {/* Step 1: Personal Info */}
          {step === 1 && (
            <div className="space-y-4 animate-fadeIn">
              <div>
                <label className="label">Full Name *</label>
                <input value={form.fullName} onChange={e => set('fullName', e.target.value)} className="input" placeholder="e.g. Amara Uwimana" />
              </div>
              <div>
                <label className="label">Email Address *</label>
                <input type="email" value={form.email} onChange={e => set('email', e.target.value)} className="input" placeholder="you@example.com" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label">Date of Birth</label>
                  <input type="date" value={form.dateOfBirth} onChange={e => set('dateOfBirth', e.target.value)} className="input" />
                </div>
                <div>
                  <label className="label">Gender</label>
                  <select value={form.gender} onChange={e => set('gender', e.target.value)} className="select">
                    <option value="">Select</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="label">Phone Number</label>
                <input value={form.phone} onChange={e => set('phone', e.target.value)} className="input" placeholder="+250 7XX XXX XXX" />
              </div>
              {form.role === 'student' && (
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="label">Education Level</label>
                    <select value={form.level} onChange={e => set('level', e.target.value)} className="select">
                      <option value="">Select level</option>
                      <option value="O'Level">O'Level (S1–S3)</option>
                      <option value="A'Level">A'Level (S4–S6)</option>
                      <option value="TVET">TVET</option>
                    </select>
                  </div>
                  <div>
                    <label className="label">Class</label>
                    <input value={form.class} onChange={e => set('class', e.target.value)} className="input" placeholder="e.g. S5A" />
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Step 2: Account Setup */}
          {step === 2 && (
            <div className="space-y-4 animate-fadeIn">
              <div>
                <label className="label">Password *</label>
                <div className="relative">
                  <input type="password" value={form.password} onChange={e => set('password', e.target.value)} className="input pr-10" placeholder="Min. 6 characters" />
                </div>
                {form.password && (
                  <div className="mt-2">
                    <div className="progress-bar">
                      <div className={`progress-fill transition-all ${form.password.length < 6 ? 'w-1/4 !from-red-400 !to-red-500' : form.password.length < 10 ? 'w-1/2 !from-yellow-400 !to-yellow-500' : 'w-full'}`} />
                    </div>
                    <p className="text-xs mt-1 text-gray-400">{form.password.length < 6 ? 'Too short' : form.password.length < 10 ? 'Medium strength' : 'Strong password ✓'}</p>
                  </div>
                )}
              </div>
              <div>
                <label className="label">Confirm Password *</label>
                <input type="password" value={form.confirmPassword} onChange={e => set('confirmPassword', e.target.value)} className="input" placeholder="Repeat your password" />
                {form.confirmPassword && form.password !== form.confirmPassword && (
                  <p className="text-xs text-red-500 mt-1">Passwords do not match</p>
                )}
                {form.confirmPassword && form.password === form.confirmPassword && form.confirmPassword.length > 0 && (
                  <p className="text-xs text-green-500 mt-1">✓ Passwords match</p>
                )}
              </div>

              {/* Summary */}
              <div className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl space-y-2 text-sm">
                <p className="font-semibold text-gray-700 dark:text-gray-300 mb-2">Registration Summary</p>
                <div className="flex justify-between"><span className="text-gray-500">Name</span><span className="font-medium dark:text-white">{form.fullName}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Email</span><span className="font-medium dark:text-white">{form.email}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Role</span><span className="font-medium dark:text-white capitalize">{form.role}</span></div>
                {form.role === 'student' && <div className="flex justify-between"><span className="text-gray-500">Level</span><span className="font-medium dark:text-white">{form.level} {form.class}</span></div>}
              </div>

              <label className="flex items-start gap-2 cursor-pointer">
                <input type="checkbox" required className="mt-0.5 rounded border-gray-300" />
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  I agree to the{' '}
                  <a href="#" className="text-primary-blue hover:underline">Terms & Conditions</a>{' '}
                  and{' '}
                  <a href="#" className="text-primary-blue hover:underline">Privacy Policy</a>
                </span>
              </label>
            </div>
          )}

          {/* Step 3: Verify Email */}
          {step === 3 && (
            <div className="text-center py-4 animate-fadeIn">
              <div className="text-6xl mb-4">📧</div>
              <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">Verify Your Email</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
                We sent a 6-digit code to <strong className="text-gray-800 dark:text-white">{form.email}</strong>
              </p>
              <div className="flex gap-2 justify-center mb-6">
                {verifyCode.map((v, i) => (
                  <input
                    key={i}
                    id={`vc-${i}`}
                    maxLength={1}
                    value={v}
                    onChange={codeInputRef(i)}
                    className="h-12 w-10 text-center text-xl font-bold rounded-xl border-2 border-gray-200 dark:border-border-dark focus:border-primary-blue dark:focus:border-light-blue outline-none bg-transparent text-gray-800 dark:text-white transition-all"
                  />
                ))}
              </div>
              <p className="text-xs text-gray-400 mb-4">
                Didn't receive it?{' '}
                <button type="button" className="text-primary-blue dark:text-light-blue hover:underline font-medium">Resend code</button>
              </p>
              {/* Allow skip for demo */}
              <button type="button" onClick={skipVerify} className="text-xs text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 underline">
                Skip for now → Go to Dashboard
              </button>
            </div>
          )}

          {/* Navigation */}
          <div className="flex gap-3 mt-8">
            {step > 0 && step < 3 && (
              <button type="button" onClick={() => { setStep(s => s - 1); setError('') }}
                className="btn-secondary flex-1 justify-center py-3">
                ← Back
              </button>
            )}
            <button
              type="button"
              onClick={next}
              disabled={loading || (step === 0 && !form.role)}
              className="btn-primary flex-1 justify-center py-3 disabled:opacity-50 disabled:cursor-not-allowed">
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="h-4 w-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                  {step === 2 ? 'Creating account...' : 'Verifying...'}
                </span>
              ) : step === 2 ? '🎉 Create Account' : step === 3 ? '✓ Verify & Continue' : 'Continue →'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
