import React, { useState } from 'react'
import DashLayout from '../components/DashLayout'
import { useApp } from '../store/AppContext'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadialBarChart, RadialBar } from 'recharts'

const sidebarItems = [
  { icon: '📊', label: 'Dashboard', href: 'dashboard' },
  { icon: '📚', label: 'My Subjects', href: 'subjects' },
  { icon: '🎬', label: 'Live Classes', href: 'live', badge: 1 },
  { icon: '📝', label: 'Assignments', href: 'assignments', badge: 3 },
  { icon: '🧠', label: 'Quizzes', href: 'quizzes' },
  { icon: '📋', label: 'Exams', href: 'exams' },
  { icon: '📈', label: 'My Results', href: 'results' },
  { icon: '🏆', label: 'Certificates', href: 'certificates' },
  { icon: '📖', label: 'PDF Library', href: 'library' },
  { icon: '💬', label: 'Class Chat', href: 'chat' },
  { icon: '🤖', label: 'AI Tutor', href: 'ai' },
  { icon: '🔔', label: 'Notifications', href: 'notifications', badge: 4 },
  { icon: '⚙️', label: 'Settings', href: 'settings' },
]

const progressData = [
  { month: 'Jan', score: 65 }, { month: 'Feb', score: 70 }, { month: 'Mar', score: 68 },
  { month: 'Apr', score: 75 }, { month: 'May', score: 80 }, { month: 'Jun', score: 87 },
]

const subjects = [
  { name: 'Mathematics', icon: '📐', progress: 87, grade: 'A', teacher: 'Mr. Nkurunziza', nextClass: 'Today 2PM', color: 'from-blue-500 to-blue-700' },
  { name: 'Physics', icon: '⚡', progress: 74, grade: 'B+', teacher: 'Mrs. Uwase', nextClass: 'Wed 10AM', color: 'from-purple-500 to-purple-700' },
  { name: 'Chemistry', icon: '🧪', progress: 82, grade: 'A-', teacher: 'Mr. Habimana', nextClass: 'Thu 8AM', color: 'from-green-500 to-teal-600' },
  { name: 'Biology', icon: '🧬', progress: 69, grade: 'B', teacher: 'Mrs. Mukamana', nextClass: 'Fri 11AM', color: 'from-orange-500 to-red-500' },
  { name: 'English', icon: '📝', progress: 91, grade: 'A+', teacher: 'Mr. Bizimana', nextClass: 'Mon 9AM', color: 'from-pink-500 to-rose-600' },
  { name: 'History', icon: '📜', progress: 78, grade: 'B+', teacher: 'Mrs. Ingabire', nextClass: 'Tue 3PM', color: 'from-yellow-500 to-orange-500' },
]

const quizzes = [
  { subject: 'Mathematics', title: 'Algebra Quiz 3', questions: 20, duration: '30 min', dueDate: 'Today', status: 'pending' },
  { subject: 'Physics', title: 'Waves & Sound Quiz', questions: 15, duration: '25 min', dueDate: 'Tomorrow', status: 'pending' },
  { subject: 'Chemistry', title: 'Organic Chemistry Q1', questions: 25, duration: '40 min', dueDate: 'Done', status: 'completed', score: 88 },
]

const pdfLibrary = [
  { title: 'Mathematics S5 — Calculus Notes', subject: 'Math', pages: 45, size: '2.3MB' },
  { title: 'Physics — Electricity & Magnetism', subject: 'Physics', pages: 38, size: '1.8MB' },
  { title: 'Chemistry — Organic Compounds', subject: 'Chem', pages: 52, size: '3.1MB' },
  { title: 'Biology — Cell Biology & Genetics', subject: 'Bio', pages: 60, size: '4.2MB' },
]

const chatMessages = [
  { from: 'in', sender: 'Mrs. Uwase', text: 'Good morning class! Don\'t forget physics quiz tomorrow.', time: '8:05 AM' },
  { from: 'in', sender: 'Jean Paul', text: 'Can you share the notes from last session?', time: '8:10 AM' },
  { from: 'out', sender: 'You', text: 'I already shared them in the library section!', time: '8:12 AM' },
  { from: 'in', sender: 'Mrs. Uwase', text: 'Perfect! Also, live class starts at 2PM today.', time: '8:15 AM' },
]

const examHistory = [
  { subject: 'Mathematics', type: 'Mid-Term', date: 'June 10', score: 87, grade: 'A', status: 'passed' },
  { subject: 'Physics', type: 'Quiz', date: 'June 5', score: 74, grade: 'B+', status: 'passed' },
  { subject: 'Chemistry', type: 'Mock Exam', date: 'May 28', score: 82, grade: 'A-', status: 'passed' },
  { subject: 'Biology', type: 'Assignment', date: 'May 20', score: 69, grade: 'B', status: 'passed' },
]

export default function StudentDashboard() {
  const { t } = useApp()
  const [page, setPage] = useState('dashboard')
  const [level, setLevel] = useState("A'Level")
  const [chatInput, setChatInput] = useState('')
  const [aiInput, setAiInput] = useState('')
  const [aiMessages, setAiMessages] = useState([
    { role: 'ai', text: 'Hello! I\'m your AI tutor. Ask me anything about your subjects! 🎓' }
  ])
  const [activeQuiz, setActiveQuiz] = useState<number|null>(null)
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({})

  const user = { name: 'Amara Uwimana', role: 'S5 PCM Student', avatar: 'AU', school: 'GS Kigali — S5 PCM' }

  const sendAi = () => {
    if (!aiInput.trim()) return
    setAiMessages(m => [...m, { role: 'user', text: aiInput }, { role: 'ai', text: `Great question about "${aiInput}"! Let me explain... This is a demonstration of the AI tutor interface. In production, this would connect to an AI backend to provide detailed, subject-specific explanations.` }])
    setAiInput('')
  }

  const quizQuestions = [
    { q: 'What is the derivative of x²?', opts: ['x', '2x', 'x²', '2x²'], ans: 1 },
    { q: 'Which is a quadratic equation?', opts: ['x + 2 = 0', 'x² + 3x - 4 = 0', '3x = 6', 'x³ = 8'], ans: 1 },
    { q: 'Solve: x² - 9 = 0', opts: ['x = 3', 'x = -3', 'x = ±3', 'x = 9'], ans: 2 },
  ]

  return (
    <DashLayout sidebar={sidebarItems} role="Student" user={user} activePage={page} onPageChange={setPage}>
      {/* Dashboard Overview */}
      {page === 'dashboard' && (
        <div className="dash-page">
          {/* Level Selector */}
          <div className="flex items-center gap-3 mb-6">
            <span className="text-sm font-medium text-gray-500 dark:text-gray-400">Education Level:</span>
            {["O'Level","A'Level","TVET"].map(l => (
              <button key={l} onClick={() => setLevel(l)}
                className={`px-4 py-1.5 rounded-xl text-sm font-semibold transition-all ${level === l ? 'bg-primary-blue text-white shadow-md' : 'bg-white dark:bg-card-dark border border-gray-200 dark:border-border-dark text-gray-600 dark:text-gray-400 hover:border-primary-blue'}`}>
                {l}
              </button>
            ))}
          </div>

          {/* Welcome Banner */}
          <div className="bg-gradient-to-r from-primary-blue to-light-blue rounded-2xl p-6 text-white mb-6 relative overflow-hidden">
            <div className="absolute right-0 top-0 opacity-10 text-[120px] -mt-4">🎓</div>
            <div className="relative z-10">
              <p className="text-white/75 text-sm mb-1">Welcome back,</p>
              <h2 className="text-2xl font-black mb-2">{user.name} 👋</h2>
              <p className="text-white/80 text-sm">{user.school} • {level} Program</p>
              <div className="flex items-center gap-4 mt-4">
                <div className="bg-white/15 rounded-xl px-4 py-2 text-center"><p className="text-xl font-black">87%</p><p className="text-xs text-white/70">Avg Score</p></div>
                <div className="bg-white/15 rounded-xl px-4 py-2 text-center"><p className="text-xl font-black">6/6</p><p className="text-xs text-white/70">Subjects</p></div>
                <div className="bg-white/15 rounded-xl px-4 py-2 text-center"><p className="text-xl font-black">Top 5%</p><p className="text-xs text-white/70">Class Rank</p></div>
              </div>
            </div>
          </div>

          {/* Stat Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {[
              { icon: '📚', label: 'Active Subjects', value: '6', change: '+2', color: 'text-blue-600' },
              { icon: '🎬', label: 'Live Classes', value: '3', change: 'Today', color: 'text-green-600' },
              { icon: '📝', label: 'Pending Tasks', value: '5', change: '3 due soon', color: 'text-yellow-600' },
              { icon: '🏆', label: 'Certificates', value: '2', change: 'Earned', color: 'text-purple-600' },
            ].map(s => (
              <div key={s.label} className="card">
                <div className="flex items-start justify-between mb-2">
                  <span className="text-2xl">{s.icon}</span>
                  <span className={`text-xs font-semibold ${s.color}`}>{s.change}</span>
                </div>
                <p className="text-2xl font-black text-gray-800 dark:text-white">{s.value}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{s.label}</p>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Progress Chart */}
            <div className="card lg:col-span-2">
              <h3 className="section-title">Academic Progress</h3>
              <ResponsiveContainer width="100%" height={200}>
                <AreaChart data={progressData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} domain={[50, 100]} />
                  <Tooltip />
                  <Area type="monotone" dataKey="score" stroke="#1E88E5" fill="#1E88E5" fillOpacity={0.1} strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Upcoming */}
            <div className="card">
              <h3 className="section-title">Upcoming</h3>
              <div className="space-y-3">
                {[
                  { title: 'Math Live Class', time: 'Today 2:00 PM', icon: '📹', type: 'live' },
                  { title: 'Physics Quiz', time: 'Tomorrow 9:00 AM', icon: '🧠', type: 'quiz' },
                  { title: 'Chemistry Exam', time: 'Jun 25, 10AM', icon: '📋', type: 'exam' },
                  { title: 'Biology Assignment', time: 'Jun 27', icon: '📝', type: 'task' },
                ].map(e => (
                  <div key={e.title} className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800/50 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700/50 transition-colors cursor-pointer">
                    <span className="text-xl">{e.icon}</span>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-gray-800 dark:text-white truncate">{e.title}</p>
                      <p className="text-xs text-gray-400">{e.time}</p>
                    </div>
                    <span className={`badge ml-auto flex-shrink-0 ${e.type === 'live' ? 'badge-red' : e.type === 'quiz' ? 'badge-blue' : e.type === 'exam' ? 'badge-purple' : 'badge-gold'}`}>{e.type}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Subjects Page */}
      {page === 'subjects' && (
        <div className="dash-page">
          <div className="page-header">
            <h1 className="page-title">📚 My Subjects — {level}</h1>
            <div className="flex gap-2">
              {["O'Level","A'Level","TVET"].map(l => (
                <button key={l} onClick={() => setLevel(l)} className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${level === l ? 'bg-primary-blue text-white' : 'bg-white dark:bg-card-dark border border-gray-200 dark:border-border-dark text-gray-600 dark:text-gray-400'}`}>{l}</button>
              ))}
            </div>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {subjects.map(s => (
              <div key={s.name} className="card-hover group">
                <div className={`h-16 w-16 rounded-2xl bg-gradient-to-br ${s.color} flex items-center justify-center text-3xl mb-4 group-hover:scale-105 transition-transform shadow-md`}>{s.icon}</div>
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-bold text-gray-800 dark:text-white">{s.name}</h3>
                  <span className="badge-blue">{s.grade}</span>
                </div>
                <p className="text-xs text-gray-400 mb-3">👨🏫 {s.teacher}</p>
                <div className="mb-3">
                  <div className="flex justify-between text-xs mb-1"><span className="text-gray-500">Progress</span><span className="font-semibold text-gray-700 dark:text-gray-300">{s.progress}%</span></div>
                  <div className="progress-bar"><div className="progress-fill" style={{ width: `${s.progress}%` }} /></div>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-border-dark">
                  <span className="text-xs text-gray-400">⏰ {s.nextClass}</span>
                  <div className="flex gap-1.5">
                    <button className="btn-ghost text-xs py-1 px-2">Notes</button>
                    <button className="btn-primary text-xs py-1 px-2">Join Class</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Live Classes */}
      {page === 'live' && (
        <div className="dash-page">
          <div className="page-header"><h1 className="page-title">🎬 Live Classes</h1></div>
          {/* Active Live */}
          <div className="bg-gradient-to-r from-red-600 to-red-800 rounded-2xl p-6 mb-6 text-white">
            <div className="flex items-center gap-3 mb-3">
              <span className="h-3 w-3 rounded-full bg-white animate-pulse" />
              <span className="font-semibold">LIVE NOW</span>
              <span className="ml-auto badge bg-red-900/50 text-white border border-red-400/30">45 Students</span>
            </div>
            <h3 className="text-2xl font-black mb-1">Mathematics — Calculus Integration</h3>
            <p className="text-white/75 text-sm mb-4">Mr. Nkurunziza • Started 15 minutes ago</p>
            <div className="flex gap-3">
              <button className="px-6 py-3 bg-white text-red-600 rounded-xl font-bold text-sm hover:bg-gray-100 transition-colors">📹 Join Live Class</button>
              <button className="px-6 py-3 bg-white/20 text-white rounded-xl font-semibold text-sm hover:bg-white/30 transition-colors">💬 Chat</button>
            </div>
          </div>
          {/* Scheduled */}
          <h3 className="section-title">Scheduled Classes</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { s:'Physics','t':'Mrs. Uwase',d:'Wednesday, Jun 19','at':'10:00 AM','dur':'60 min',c:'bg-purple-50 dark:bg-purple-900/20 border-purple-200 dark:border-purple-800'},
              { s:'Chemistry','t':'Mr. Habimana',d:'Thursday, Jun 20','at':'8:00 AM','dur':'45 min',c:'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800'},
              { s:'Biology','t':'Mrs. Mukamana',d:'Friday, Jun 21','at':'11:00 AM','dur':'60 min',c:'bg-orange-50 dark:bg-orange-900/20 border-orange-200 dark:border-orange-800'},
            ].map(cl => (
              <div key={cl.s} className={`card border-2 ${cl.c}`}>
                <div className="flex items-start justify-between mb-3">
                  <h4 className="font-bold text-gray-800 dark:text-white">{cl.s}</h4>
                  <span className="badge-blue">{cl.dur}</span>
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">👨🏫 {cl.t}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">📅 {cl.d} at {cl.at}</p>
                <div className="flex gap-2">
                  <button className="btn-secondary flex-1 justify-center text-xs py-2">Remind Me</button>
                  <button className="btn-primary flex-1 justify-center text-xs py-2">Add to Calendar</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Quizzes */}
      {page === 'quizzes' && (
        <div className="dash-page">
          <div className="page-header"><h1 className="page-title">🧠 Quizzes</h1></div>
          {activeQuiz === null ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {quizzes.map((q, i) => (
                <div key={q.title} className="card-hover">
                  <div className="flex items-start justify-between mb-3">
                    <span className={`badge ${q.status === 'completed' ? 'badge-green' : 'badge-gold'}`}>{q.status === 'completed' ? `✓ ${q.score}%` : 'Pending'}</span>
                    <span className="text-xs text-gray-400">{q.dueDate}</span>
                  </div>
                  <h3 className="font-bold text-gray-800 dark:text-white mb-1">{q.title}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">{q.subject} • {q.questions} questions • {q.duration}</p>
                  {q.status === 'pending' ? (
                    <button onClick={() => setActiveQuiz(i)} className="btn-primary w-full justify-center text-sm py-2.5">Start Quiz →</button>
                  ) : (
                    <button className="btn-secondary w-full justify-center text-sm py-2.5">View Results</button>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="max-w-2xl mx-auto">
              <div className="card">
                <div className="flex items-center justify-between mb-6">
                  <div><h3 className="font-bold text-gray-800 dark:text-white">{quizzes[activeQuiz].title}</h3><p className="text-sm text-gray-400">{quizzes[activeQuiz].subject}</p></div>
                  <div className="text-center"><p className="text-2xl font-black text-red-500">28:45</p><p className="text-xs text-gray-400">Time Left</p></div>
                </div>
                <div className="flex gap-1.5 mb-6">
                  {quizQuestions.map((_, i) => <div key={i} className={`flex-1 h-1.5 rounded-full ${quizAnswers[i] !== undefined ? 'bg-primary-blue' : 'bg-gray-200 dark:bg-gray-700'}`} />)}
                </div>
                {quizQuestions.map((q, qi) => (
                  <div key={qi} className="mb-6">
                    <p className="font-semibold text-gray-800 dark:text-white mb-3">Q{qi+1}. {q.q}</p>
                    <div className="space-y-2">
                      {q.opts.map((opt, oi) => (
                        <button key={oi} onClick={() => setQuizAnswers(a => ({...a,[qi]:oi}))}
                          className={`quiz-option w-full ${quizAnswers[qi] === oi ? 'quiz-option-selected' : ''}`}>
                          <span className={`h-7 w-7 rounded-full border-2 flex items-center justify-center text-xs font-bold flex-shrink-0 ${quizAnswers[qi] === oi ? 'border-primary-blue bg-primary-blue text-white' : 'border-gray-300 text-gray-500'}`}>{String.fromCharCode(65+oi)}</span>
                          <span className="text-sm text-gray-700 dark:text-gray-300">{opt}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
                <div className="flex gap-3">
                  <button onClick={() => setActiveQuiz(null)} className="btn-secondary flex-1 justify-center py-3">← Cancel</button>
                  <button onClick={() => setActiveQuiz(null)} className="btn-primary flex-1 justify-center py-3">Submit Quiz 🏆</button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Results */}
      {page === 'results' && (
        <div className="dash-page">
          <div className="page-header"><h1 className="page-title">📈 My Results</h1><button className="btn-secondary text-sm">📥 Download Report</button></div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {[{l:'Average Score',v:'81%',i:'📊',c:'text-blue-600'},{l:'Best Subject',v:'English A+',i:'🏅',c:'text-green-600'},{l:'Exams Taken',v:'12',i:'📋',c:'text-purple-600'},{l:'Class Rank',v:'#3 / 45',i:'🥉',c:'text-orange-600'}].map(s => (
              <div key={s.l} className="card text-center">
                <span className="text-3xl">{s.i}</span>
                <p className={`text-xl font-black mt-2 ${s.c}`}>{s.v}</p>
                <p className="text-xs text-gray-500 mt-1">{s.l}</p>
              </div>
            ))}
          </div>
          <div className="card">
            <h3 className="section-title">Exam History</h3>
            <div className="table-wrapper">
              <table className="table">
                <thead><tr><th className="th">Subject</th><th className="th">Type</th><th className="th">Date</th><th className="th">Score</th><th className="th">Grade</th><th className="th">Status</th></tr></thead>
                <tbody>
                  {examHistory.map((e, i) => (
                    <tr key={i} className="tr-hover">
                      <td className="td font-medium">{e.subject}</td>
                      <td className="td">{e.type}</td>
                      <td className="td text-gray-400">{e.date}</td>
                      <td className="td"><span className="font-bold text-primary-blue dark:text-light-blue">{e.score}%</span></td>
                      <td className="td"><span className="badge-blue">{e.grade}</span></td>
                      <td className="td"><span className="badge-green">✓ {e.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Certificates */}
      {page === 'certificates' && (
        <div className="dash-page">
          <div className="page-header"><h1 className="page-title">🏆 My Certificates</h1></div>
          <div className="grid sm:grid-cols-2 gap-6">
            {[
              { title: 'Mathematics Excellence Award', date: 'June 2024', issuer: 'GS Kigali — RwandaLearn Hub', grade: 'Distinction' },
              { title: 'Science & Technology Certificate', date: 'May 2024', issuer: 'Rwanda Education Board', grade: 'Merit' },
            ].map((cert, i) => (
              <div key={i} className="certificate">
                <div className="absolute top-4 left-4 right-4 bottom-4 border-4 border-primary-blue/15 rounded-2xl pointer-events-none" />
                <div className="text-5xl mb-4">🏆</div>
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2">Certificate of Achievement</p>
                <h3 className="text-xl font-black text-primary-blue dark:text-light-blue mb-2">{cert.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Awarded to <strong className="text-gray-800 dark:text-white">Amara Uwimana</strong></p>
                <p className="text-sm text-gray-500 mb-4">{cert.issuer}</p>
                <div className="flex items-center justify-center gap-4 mb-5">
                  <span className="badge-gold">{cert.grade}</span>
                  <span className="text-xs text-gray-400">{cert.date}</span>
                </div>
                <div className="flex gap-3 justify-center">
                  <button className="btn-primary text-sm px-6">📥 Download PDF</button>
                  <button className="btn-secondary text-sm px-6">🔗 Share</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* PDF Library */}
      {page === 'library' && (
        <div className="dash-page">
          <div className="page-header">
            <h1 className="page-title">📖 PDF Library</h1>
            <div className="relative"><span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">🔍</span><input className="pl-9 input w-56" placeholder="Search PDFs..." /></div>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {pdfLibrary.map(pdf => (
              <div key={pdf.title} className="card-hover">
                <div className="h-28 rounded-xl bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 flex items-center justify-center text-5xl mb-4">📄</div>
                <h3 className="font-semibold text-gray-800 dark:text-white text-sm mb-2 leading-snug">{pdf.title}</h3>
                <div className="flex items-center gap-3 text-xs text-gray-400 mb-4">
                  <span>📚 {pdf.pages} pages</span><span>💾 {pdf.size}</span>
                  <span className="badge-blue ml-auto">{pdf.subject}</span>
                </div>
                <div className="flex gap-2">
                  <button className="btn-secondary flex-1 justify-center text-xs py-2">👁 Preview</button>
                  <button className="btn-primary flex-1 justify-center text-xs py-2">📥 Download</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Class Chat */}
      {page === 'chat' && (
        <div className="dash-page max-h-[calc(100vh-4rem)]">
          <div className="page-header"><h1 className="page-title">💬 Class Chat</h1><span className="badge-green">S5 PCM • 45 members</span></div>
          <div className="card flex flex-col" style={{ height: 'calc(100vh - 220px)' }}>
            <div className="flex-1 overflow-y-auto space-y-3 p-2">
              {chatMessages.map((msg, i) => (
                <div key={i} className={`flex gap-2 ${msg.from === 'out' ? 'flex-row-reverse' : ''}`}>
                  {msg.from === 'in' && <div className="avatar h-8 w-8 text-xs flex-shrink-0">{msg.sender.split(' ').map(w=>w[0]).join('').slice(0,2)}</div>}
                  <div className={`max-w-xs`}>
                    {msg.from === 'in' && <p className="text-xs text-gray-400 mb-1 ml-1">{msg.sender}</p>}
                    <div className={msg.from === 'out' ? 'chat-bubble-out' : 'chat-bubble-in'}>{msg.text}</div>
                    <p className="text-xs text-gray-400 mt-1 ml-1">{msg.time}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="border-t border-gray-100 dark:border-border-dark pt-3 flex gap-2">
              <input value={chatInput} onChange={e => setChatInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && setChatInput('')} className="input flex-1" placeholder="Type a message..." />
              <button onClick={() => setChatInput('')} className="btn-primary px-4">Send</button>
            </div>
          </div>
        </div>
      )}

      {/* AI Tutor */}
      {page === 'ai' && (
        <div className="dash-page">
          <div className="page-header"><h1 className="page-title">🤖 AI Tutor</h1><span className="badge-green">● Online</span></div>
          <div className="max-w-2xl mx-auto">
            <div className="card mb-4">
              <div className="flex items-center gap-3 mb-4 pb-3 border-b border-gray-100 dark:border-border-dark">
                <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-purple-500 to-purple-700 flex items-center justify-center text-xl">🤖</div>
                <div><p className="font-semibold text-gray-800 dark:text-white">RwandaLearn AI Tutor</p><p className="text-xs text-green-500">● Available 24/7</p></div>
              </div>
              <div className="space-y-3 mb-4 max-h-72 overflow-y-auto">
                {aiMessages.map((m, i) => (
                  <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={m.role === 'user' ? 'chat-bubble-out' : 'chat-bubble-in text-gray-800 dark:text-gray-100'}>{m.text}</div>
                  </div>
                ))}
              </div>
              <div className="flex gap-2">
                <input value={aiInput} onChange={e => setAiInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && sendAi()} className="input flex-1" placeholder="Ask me anything about your subjects..." />
                <button onClick={sendAi} className="btn-primary px-4">Ask 🚀</button>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {['Explain photosynthesis','Help with integration','What is Newton\'s 3rd law?','Grammar: Present Perfect'].map(q => (
                <button key={q} onClick={() => setAiInput(q)} className="card-hover text-left text-sm text-gray-600 dark:text-gray-400 hover:text-primary-blue dark:hover:text-light-blue py-3">
                  💡 {q}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Assignments */}
      {page === 'assignments' && (
        <div className="dash-page">
          <div className="page-header"><h1 className="page-title">📝 Assignments</h1></div>
          <div className="space-y-4">
            {[
              { subject:'Mathematics',title:'Integration Problems Set 3',due:'Jun 20',status:'pending',priority:'high'},
              { subject:'Physics',title:'Lab Report: Wave Motion',due:'Jun 22',status:'pending',priority:'medium'},
              { subject:'Chemistry',title:'Organic Compounds Essay',due:'Jun 25',status:'submitted',priority:'low'},
              { subject:'English',title:'Comprehension & Essay Writing',due:'Jun 18',status:'graded',score:88,priority:'low'},
            ].map((a, i) => (
              <div key={i} className="card flex items-center gap-4">
                <div className="h-12 w-12 rounded-xl bg-primary-blue/10 dark:bg-primary-blue/20 flex items-center justify-center text-xl flex-shrink-0">📝</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-0.5">
                    <h3 className="font-semibold text-gray-800 dark:text-white text-sm">{a.title}</h3>
                    <span className={`badge ${a.priority === 'high' ? 'badge-red' : a.priority === 'medium' ? 'badge-gold' : 'badge-green'}`}>{a.priority}</span>
                  </div>
                  <p className="text-xs text-gray-400">{a.subject} • Due: {a.due}</p>
                </div>
                <div className="flex items-center gap-3">
                  {a.status === 'graded' && <span className="badge-green">{a.score}%</span>}
                  <span className={`badge ${a.status === 'pending' ? 'badge-gold' : a.status === 'submitted' ? 'badge-blue' : 'badge-green'}`}>{a.status}</span>
                  {a.status === 'pending' && <button className="btn-primary text-xs py-1.5 px-3">Submit</button>}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Notifications */}
      {page === 'notifications' && (
        <div className="dash-page">
          <div className="page-header"><h1 className="page-title">🔔 Notifications</h1><button className="btn-ghost text-sm">Mark all as read</button></div>
          <div className="space-y-3 max-w-2xl">
            {[
              {icon:'📹',text:'Mathematics Live Class is starting in 15 minutes. Join now!',time:'Just now',read:false,type:'live'},
              {icon:'📝',text:'New assignment posted: Integration Problems Set 3 due Jun 20',time:'2 hours ago',read:false,type:'assignment'},
              {icon:'🏆',text:'Congratulations! You scored 88% in Chemistry Quiz 2',time:'Yesterday',read:false,type:'result'},
              {icon:'📅',text:'Physics exam scheduled for June 25 at 9:00 AM',time:'2 days ago',read:true,type:'exam'},
              {icon:'📢',text:'School announcement: Term 3 begins July 1st',time:'3 days ago',read:true,type:'announcement'},
            ].map((n, i) => (
              <div key={i} className={`card flex items-start gap-4 cursor-pointer hover:shadow-md transition-all ${!n.read ? 'border-l-4 border-l-primary-blue dark:border-l-light-blue' : ''}`}>
                <span className="text-2xl flex-shrink-0">{n.icon}</span>
                <div className="flex-1">
                  <p className={`text-sm leading-snug ${!n.read ? 'font-semibold text-gray-800 dark:text-white' : 'text-gray-600 dark:text-gray-400'}`}>{n.text}</p>
                  <p className="text-xs text-gray-400 mt-1">{n.time}</p>
                </div>
                {!n.read && <div className="h-2.5 w-2.5 rounded-full bg-primary-blue flex-shrink-0 mt-1" />}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Exams */}
      {page === 'exams' && (
        <div className="dash-page">
          <div className="page-header"><h1 className="page-title">📋 Exams</h1></div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-6">
            {[
              {subj:'Mathematics',title:'Mid-Term Examination',date:'June 25, 2024',time:'9:00 AM',dur:'3 hours',status:'upcoming',room:'Room 12A'},
              {subj:'Physics',title:'Practical Examination',date:'June 27, 2024',time:'2:00 PM',dur:'2 hours',status:'upcoming',room:'Lab 2'},
              {subj:'Chemistry',title:'Mock Examination',date:'Completed',time:'','dur':'',status:'completed',score:82},
            ].map((ex, i) => (
              <div key={i} className="card-hover">
                <div className="flex items-start justify-between mb-3">
                  <span className={`badge ${ex.status === 'upcoming' ? 'badge-blue' : 'badge-green'}`}>{ex.status}</span>
                  {ex.score && <span className="badge-gold">{ex.score}%</span>}
                </div>
                <h3 className="font-bold text-gray-800 dark:text-white mb-1">{ex.subj}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{ex.title}</p>
                {ex.status === 'upcoming' && (
                  <>
                    <p className="text-xs text-gray-400 mb-1">📅 {ex.date} at {ex.time}</p>
                    <p className="text-xs text-gray-400 mb-1">⏱ Duration: {ex.dur}</p>
                    <p className="text-xs text-gray-400 mb-4">📍 {ex.room}</p>
                    <button className="btn-primary w-full justify-center text-sm py-2.5">View Details</button>
                  </>
                )}
                {ex.status === 'completed' && (
                  <div className="mt-3 flex gap-2">
                    <button className="btn-secondary flex-1 justify-center text-sm py-2">Results</button>
                    <button className="btn-ghost flex-1 justify-center text-sm py-2">Review</button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Settings */}
      {page === 'settings' && (
        <div className="dash-page">
          <div className="page-header"><h1 className="page-title">⚙️ Settings</h1></div>
          <div className="max-w-xl space-y-5">
            <div className="card">
              <h3 className="section-title">Profile Information</h3>
              <div className="flex items-center gap-4 mb-5">
                <div className="avatar h-16 w-16 text-xl">AU</div>
                <div><p className="font-bold text-gray-800 dark:text-white">Amara Uwimana</p><p className="text-sm text-gray-400">S5 PCM • GS Kigali</p><button className="text-xs text-primary-blue mt-1 hover:underline">Change Avatar</button></div>
              </div>
              <div className="space-y-3">
                <div><label className="label">Full Name</label><input className="input" defaultValue="Amara Uwimana" /></div>
                <div><label className="label">Email</label><input className="input" defaultValue="amara@student.rw" /></div>
                <div><label className="label">Phone</label><input className="input" defaultValue="+250 788 123 456" /></div>
                <button className="btn-primary text-sm">Save Changes</button>
              </div>
            </div>
            <div className="card">
              <h3 className="section-title">Preferences</h3>
              <div className="space-y-4">
                {[{l:'Email Notifications',d:'Receive exam and class reminders by email'},{l:'SMS Alerts',d:'Get urgent notifications via SMS'},{l:'Push Notifications',d:'Browser push notifications'}].map(p => (
                  <div key={p.l} className="flex items-center justify-between">
                    <div><p className="text-sm font-medium text-gray-700 dark:text-gray-300">{p.l}</p><p className="text-xs text-gray-400">{p.d}</p></div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" defaultChecked className="sr-only peer" />
                      <div className="w-10 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-blue" />
                    </label>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </DashLayout>
  )
}
