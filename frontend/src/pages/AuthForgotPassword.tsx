import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useApp } from '../store/AppContext'

export default function ForgotPassword() {
  const { theme, toggleTheme } = useApp()
  const [step, setStep] = useState<'email'|'code'|'reset'|'done'>('email')
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      if (step === 'email') setStep('code')
      else if (step === 'code') setStep('reset')
      else if (step === 'reset') setStep('done')
    }, 1200)
  }

  return (
    <div className="min-h-screen bg-bg-light dark:bg-bg-dark flex items-center justify-center p-4">
      <div className="w-full max-w-md animate-fadeIn">
        {/* Header */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-primary-blue to-light-blue flex items-center justify-center font-black text-white text-sm shadow-md">RL</div>
            <span className="font-extrabold text-primary-blue dark:text-white text-lg">RwandaLearn Hub</span>
          </Link>
          <div className="flex items-center justify-center mb-2">
            {[{l:'Email',s:'email'},{l:'Verify',s:'code'},{l:'Reset',s:'reset'}].map((item, i, arr) => (
              <React.Fragment key={item.s}>
                <div className={`flex flex-col items-center gap-1 ${step === item.s ? 'opacity-100' : step === 'done' || ['code','reset'].indexOf(step) > ['code','reset'].indexOf(item.s as any) ? 'opacity-100' : 'opacity-40'}`}>
                  <div className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${step === item.s ? 'bg-primary-blue text-white' : 'bg-green-500 text-white'}`}>{i+1}</div>
                  <span className="text-xs text-gray-500 dark:text-gray-400">{item.l}</span>
                </div>
                {i < arr.length - 1 && <div className="w-16 h-0.5 bg-gray-200 dark:bg-gray-700 mb-4 mx-1" />}
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="card">
          {step === 'email' && (
            <>
              <div className="text-center mb-6">
                <div className="text-5xl mb-3">🔐</div>
                <h2 className="text-2xl font-black text-gray-800 dark:text-white">Forgot Password?</h2>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">Enter your email and we'll send a reset code.</p>
              </div>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="label">Email Address</label>
                  <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="input" placeholder="you@example.com" required />
                </div>
                <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-3">
                  {loading ? <span className="flex items-center gap-2"><span className="h-4 w-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />Sending...</span> : 'Send Reset Code →'}
                </button>
              </form>
            </>
          )}

          {step === 'code' && (
            <>
              <div className="text-center mb-6">
                <div className="text-5xl mb-3">📨</div>
                <h2 className="text-2xl font-black text-gray-800 dark:text-white">Check Your Email</h2>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">We sent a 6-digit code to <strong>{email}</strong></p>
              </div>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="flex gap-2 justify-center">
                  {Array(6).fill(0).map((_, i) => (
                    <input key={i} maxLength={1} className="h-12 w-10 text-center text-xl font-bold rounded-xl border-2 border-gray-200 dark:border-border-dark focus:border-primary-blue outline-none bg-transparent dark:text-white transition-all" />
                  ))}
                </div>
                <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-3">
                  {loading ? <span className="flex items-center gap-2"><span className="h-4 w-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />Verifying...</span> : 'Verify Code →'}
                </button>
                <p className="text-center text-xs text-gray-400">Didn't receive? <button type="button" className="text-primary-blue hover:underline font-medium">Resend in 60s</button></p>
              </form>
            </>
          )}

          {step === 'reset' && (
            <>
              <div className="text-center mb-6">
                <div className="text-5xl mb-3">🔑</div>
                <h2 className="text-2xl font-black text-gray-800 dark:text-white">New Password</h2>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">Create a strong new password.</p>
              </div>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div><label className="label">New Password</label><input type="password" className="input" placeholder="Min. 8 characters" /></div>
                <div><label className="label">Confirm New Password</label><input type="password" className="input" placeholder="Repeat new password" /></div>
                <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-3">
                  {loading ? <span className="flex items-center gap-2"><span className="h-4 w-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />Updating...</span> : 'Reset Password →'}
                </button>
              </form>
            </>
          )}

          {step === 'done' && (
            <div className="text-center py-4">
              <div className="text-6xl mb-4">🎉</div>
              <h2 className="text-2xl font-black text-gray-800 dark:text-white mb-2">Password Reset!</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">Your password has been successfully reset. You can now log in with your new credentials.</p>
              <Link to="/login" className="btn-primary w-full justify-center py-3">Go to Login →</Link>
            </div>
          )}

          <div className="mt-5 text-center">
            <Link to="/login" className="text-sm text-gray-400 hover:text-primary-blue dark:hover:text-light-blue transition-colors">← Back to Login</Link>
          </div>
        </div>
      </div>
    </div>
  )
}
