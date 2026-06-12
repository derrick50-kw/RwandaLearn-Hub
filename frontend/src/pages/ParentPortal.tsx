import React, { useState } from 'react'
import DashLayout from '../components/DashLayout'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const sidebarItems = [
  { icon: '📊', label: 'Dashboard', href: 'dashboard' },
  { icon: '📈', label: 'Performance', href: 'performance' },
  { icon: '📅', label: 'Attendance', href: 'attendance' },
  { icon: '⚠️', label: 'Discipline', href: 'discipline' },
  { icon: '💰', label: 'School Fees', href: 'fees' },
  { icon: '📢', label: 'Announcements', href: 'announcements' },
  { icon: '💬', label: 'Messages', href: 'messages' },
  { icon: '🔔', label: 'Notifications', href: 'notifications', badge: 2 },
  { icon: '⚙️', label: 'Settings', href: 'settings' },
]

const subjectScores = [
  { subject: 'Math', score: 87 }, { subject: 'Physics', score: 74 }, { subject: 'Chem', score: 82 },
  { subject: 'Biology', score: 69 }, { subject: 'English', score: 91 }, { subject: 'History', score: 78 },
]

const chatMessages = [
  { from: 'in', sender: 'Mrs. Uwase (Physics)', text: 'Good afternoon! Amara is doing well in Physics. She just needs more practice on wave problems.', time: '10:30 AM' },
  { from: 'out', sender: 'You', text: 'Thank you for the feedback! We\'ll work on it at home.', time: '10:45 AM' },
  { from: 'in', sender: 'Mrs. Uwase (Physics)', text: 'Great! Also, please remind her about the quiz tomorrow morning.', time: '10:47 AM' },
]

export default function ParentPortal() {
  const [page, setPage] = useState('dashboard')
  const [chatInput, setChatInput] = useState('')
  const [payStep, setPayStep] = useState<'details' | 'method' | 'confirm' | 'done'>('details')
  const user = { name: 'Marie Uwimana', role: 'Parent / Guardian', avatar: 'MU', school: "Amara Uwimana's Parent" }

  return (
    <DashLayout sidebar={sidebarItems} role="Parent" user={user} activePage={page} onPageChange={setPage}>

      {/* DASHBOARD */}
      {page === 'dashboard' && (
        <div className="dash-page">
          <div className="bg-gradient-to-r from-pink-600 to-rose-600 rounded-2xl p-6 text-white mb-6 relative overflow-hidden">
            <div className="absolute right-0 top-0 opacity-10 text-[100px] -mt-4">👨👩👧</div>
            <p className="text-white/70 text-sm mb-1">Parent Portal</p>
            <h2 className="text-xl font-black mb-1">Welcome, {user.name}</h2>
            <p className="text-white/75 text-sm mb-4">Monitoring: <strong>Amara Uwimana</strong> — S5A PCM</p>
            <div className="flex gap-4">
              {[{ v: '87%', l: 'Average Score' }, { v: '95%', l: 'Attendance' }, { v: '#3', l: 'Class Rank' }].map(s => (
                <div key={s.l} className="bg-white/15 rounded-xl px-4 py-2 text-center">
                  <p className="text-xl font-black">{s.v}</p>
                  <p className="text-xs text-white/70">{s.l}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Child profile card */}
          <div className="card mb-6">
            <div className="flex items-center gap-4">
              <div className="avatar h-16 w-16 text-xl">AU</div>
              <div className="flex-1">
                <p className="font-bold text-gray-800 dark:text-white text-lg">Amara Uwimana</p>
                <p className="text-sm text-gray-500">Student ID: S5A-2024-0042</p>
                <p className="text-sm text-gray-500">Class: S5A — A'Level PCM • GS Kigali</p>
              </div>
              <div className="text-right">
                <span className="badge-green mb-1 block">Active</span>
                <p className="text-xs text-gray-400">Last seen: Today</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {[
              { icon: '📊', label: 'Average Score', value: '87%', c: 'text-blue-600' },
              { icon: '📅', label: 'Attendance Rate', value: '95%', c: 'text-green-600' },
              { icon: '💰', label: 'Fees Balance', value: '15,000 RWF', c: 'text-red-500' },
              { icon: '🔔', label: 'New Alerts', value: '2', c: 'text-yellow-600' },
            ].map(s => (
              <div key={s.label} className="card">
                <span className="text-2xl">{s.icon}</span>
                <p className={`text-xl font-black mt-2 ${s.c}`}>{s.value}</p>
                <p className="text-xs text-gray-500 mt-1">{s.label}</p>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            <div className="card">
              <h3 className="section-title">Subject Scores</h3>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={subjectScores}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="subject" tick={{ fontSize: 12 }} />
                  <YAxis domain={[50, 100]} tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Bar dataKey="score" fill="#EC407A" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="card">
              <h3 className="section-title">Recent Activity</h3>
              <div className="space-y-3">
                {[
                  { icon: '📝', text: 'Submitted Mathematics assignment', time: 'Today 9AM' },
                  { icon: '🏆', text: 'Scored 92% in Chemistry Quiz', time: 'Yesterday' },
                  { icon: '📹', text: 'Attended Physics live class', time: '2 days ago' },
                  { icon: '📥', text: 'Downloaded Biology notes PDF', time: '3 days ago' },
                ].map((a, i) => (
                  <div key={i} className="flex items-center gap-3 p-2.5 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
                    <span className="text-lg">{a.icon}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-700 dark:text-gray-300 truncate">{a.text}</p>
                      <p className="text-xs text-gray-400">{a.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* PERFORMANCE */}
      {page === 'performance' && (
        <div className="dash-page">
          <div className="page-header"><h1 className="page-title">📈 Amara's Performance</h1><button className="btn-secondary text-sm">📥 Download Report</button></div>
          <div className="grid sm:grid-cols-3 gap-4 mb-6">
            {[{ l: 'Overall Average', v: '81%', i: '📊', c: 'text-blue-600' }, { l: 'Class Rank', v: '#3 / 45', i: '🥉', c: 'text-orange-600' }, { l: 'Best Subject', v: 'English A+', i: '🏅', c: 'text-green-600' }].map(s => (
              <div key={s.l} className="card text-center"><span className="text-3xl">{s.i}</span><p className={`text-xl font-black mt-2 ${s.c}`}>{s.v}</p><p className="text-xs text-gray-500 mt-1">{s.l}</p></div>
            ))}
          </div>
          <div className="card mb-5">
            <h3 className="section-title">Subject Performance</h3>
            <div className="space-y-4">
              {subjectScores.map(s => (
                <div key={s.subject} className="flex items-center gap-4">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300 w-20">{s.subject}</span>
                  <div className="flex-1 progress-bar"><div className="progress-fill" style={{ width: `${s.score}%` }} /></div>
                  <span className={`text-sm font-bold w-12 text-right ${s.score >= 80 ? 'text-green-600' : s.score >= 60 ? 'text-blue-600' : 'text-red-500'}`}>{s.score}%</span>
                </div>
              ))}
            </div>
          </div>
          <div className="card">
            <h3 className="section-title">Exam Results</h3>
            <div className="table-wrapper">
              <table className="table">
                <thead><tr><th className="th">Subject</th><th className="th">Exam</th><th className="th">Score</th><th className="th">Grade</th><th className="th">Date</th></tr></thead>
                <tbody>
                  {[
                    { s: 'Mathematics', e: 'Mid-Term', score: 87, g: 'A', d: 'Jun 10' },
                    { s: 'Physics', e: 'Quiz 2', score: 74, g: 'B+', d: 'Jun 5' },
                    { s: 'Chemistry', e: 'Mock Exam', score: 82, g: 'A-', d: 'May 28' },
                    { s: 'English', e: 'Essay Test', score: 91, g: 'A+', d: 'May 20' },
                  ].map((r, i) => (
                    <tr key={i} className="tr-hover">
                      <td className="td font-medium">{r.s}</td>
                      <td className="td">{r.e}</td>
                      <td className="td font-bold text-primary-blue dark:text-light-blue">{r.score}%</td>
                      <td className="td"><span className="badge-blue">{r.g}</span></td>
                      <td className="td text-xs text-gray-400">{r.d}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ATTENDANCE */}
      {page === 'attendance' && (
        <div className="dash-page">
          <div className="page-header"><h1 className="page-title">📅 Attendance Report</h1></div>
          <div className="grid grid-cols-3 gap-4 mb-6">
            {[{ l: 'Present Days', v: '95', i: '✅', c: 'text-green-600' }, { l: 'Absent Days', v: '3', i: '❌', c: 'text-red-600' }, { l: 'Late Arrivals', v: '2', i: '⏰', c: 'text-yellow-600' }].map(s => (
              <div key={s.l} className="card text-center"><span className="text-2xl">{s.i}</span><p className={`text-2xl font-black mt-2 ${s.c}`}>{s.v}</p><p className="text-xs text-gray-500 mt-1">{s.l}</p></div>
            ))}
          </div>
          <div className="card">
            <h3 className="section-title">Monthly Summary</h3>
            <div className="grid grid-cols-7 gap-1">
              {['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d => <div key={d} className="text-center text-xs text-gray-400 py-1">{d}</div>)}
              {Array(35).fill(0).map((_, i) => {
                const day = i - 2
                const isWeekend = i % 7 === 0 || i % 7 === 6
                const isAbsent = [8, 15, 22].includes(i)
                const isLate = [5, 12].includes(i)
                return (
                  <div key={i} className={`aspect-square rounded-lg flex items-center justify-center text-xs font-medium transition-all ${day < 1 || day > 30 ? 'opacity-0' : isWeekend ? 'bg-gray-100 dark:bg-gray-800 text-gray-400' : isAbsent ? 'bg-red-100 dark:bg-red-900/30 text-red-600' : isLate ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700' : 'bg-green-100 dark:bg-green-900/30 text-green-700'}`}>
                    {day >= 1 && day <= 30 ? day : ''}
                  </div>
                )
              })}
            </div>
            <div className="flex gap-4 mt-4 text-xs text-gray-500">
              <span className="flex items-center gap-1"><span className="h-3 w-3 rounded bg-green-100 dark:bg-green-900/30" /> Present</span>
              <span className="flex items-center gap-1"><span className="h-3 w-3 rounded bg-red-100 dark:bg-red-900/30" /> Absent</span>
              <span className="flex items-center gap-1"><span className="h-3 w-3 rounded bg-yellow-100 dark:bg-yellow-900/30" /> Late</span>
            </div>
          </div>
        </div>
      )}

      {/* DISCIPLINE */}
      {page === 'discipline' && (
        <div className="dash-page">
          <div className="page-header"><h1 className="page-title">⚠️ Discipline Reports</h1></div>
          <div className="max-w-xl">
            <div className="card mb-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
              <div className="flex items-center gap-3">
                <span className="text-3xl">✅</span>
                <div>
                  <p className="font-semibold text-green-800 dark:text-green-300">No Active Discipline Issues</p>
                  <p className="text-sm text-green-600 dark:text-green-400">Amara has an excellent behavior record this term.</p>
                </div>
              </div>
            </div>
            <div className="card">
              <h3 className="section-title">Historical Records</h3>
              <div className="space-y-3">
                {[
                  { type: 'Late Coming', date: 'Mar 15, 2024', desc: 'Arrived 15 minutes late', resolved: true },
                  { type: 'Dress Code', date: 'Feb 8, 2024', desc: 'Minor uniform issue', resolved: true },
                ].map((d, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
                    <span className="text-lg">📋</span>
                    <div className="flex-1">
                      <p className="font-medium text-sm text-gray-700 dark:text-gray-300">{d.type}</p>
                      <p className="text-xs text-gray-400">{d.date} • {d.desc}</p>
                    </div>
                    <span className="badge-green text-xs">Resolved</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SCHOOL FEES */}
      {page === 'fees' && (
        <div className="dash-page">
          <div className="page-header"><h1 className="page-title">💰 School Fees</h1></div>
          <div className="grid sm:grid-cols-3 gap-4 mb-6">
            {[{ l: 'Total Fees', v: '75,000 RWF', i: '💼', c: 'text-gray-700 dark:text-white' }, { l: 'Paid', v: '60,000 RWF', i: '✅', c: 'text-green-600' }, { l: 'Balance', v: '15,000 RWF', i: '⏳', c: 'text-red-600' }].map(s => (
              <div key={s.l} className="card text-center"><span className="text-2xl">{s.i}</span><p className={`text-xl font-black mt-2 ${s.c}`}>{s.v}</p><p className="text-xs text-gray-500 mt-1">{s.l}</p></div>
            ))}
          </div>

          {/* Payment Flow */}
          <div className="max-w-md">
            {payStep === 'details' && (
              <div className="card space-y-4 animate-fadeIn">
                <h3 className="section-title">Pay School Fees</h3>
                <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-xl border border-yellow-200 dark:border-yellow-800">
                  <p className="text-sm font-semibold text-yellow-800 dark:text-yellow-300">Outstanding Balance</p>
                  <p className="text-2xl font-black text-yellow-700 dark:text-yellow-400">15,000 RWF</p>
                  <p className="text-xs text-yellow-600 dark:text-yellow-500">Due: June 30, 2024</p>
                </div>
                <div><label className="label">Amount to Pay (RWF)</label><input className="input" defaultValue="15,000" /></div>
                <div><label className="label">Purpose</label><select className="select"><option>Term 3 Fees</option><option>Exam Fees</option><option>Activity Fees</option></select></div>
                <button onClick={() => setPayStep('method')} className="btn-primary w-full justify-center py-3">Continue to Payment →</button>
              </div>
            )}

            {payStep === 'method' && (
              <div className="card space-y-4 animate-fadeIn">
                <h3 className="section-title">Payment Method</h3>
                <div className="space-y-3">
                  {[
                    { icon: '📱', name: 'MTN Mobile Money', desc: '*182# or MoMo App', color: 'border-yellow-400' },
                    { icon: '📲', name: 'Airtel Money', desc: '*185# or Airtel App', color: 'border-red-400' },
                    { icon: '🏦', name: 'Bank Transfer', desc: 'BK, Equity, or I&M Bank', color: 'border-blue-400' },
                  ].map((m, i) => (
                    <button key={i} onClick={() => setPayStep('confirm')}
                      className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 hover:${m.color} border-gray-200 dark:border-border-dark hover:border-current transition-all text-left`}>
                      <span className="text-2xl">{m.icon}</span>
                      <div>
                        <p className="font-semibold text-gray-800 dark:text-white">{m.name}</p>
                        <p className="text-xs text-gray-400">{m.desc}</p>
                      </div>
                      <span className="ml-auto text-gray-400">›</span>
                    </button>
                  ))}
                </div>
                <button onClick={() => setPayStep('details')} className="btn-ghost w-full justify-center text-sm">← Back</button>
              </div>
            )}

            {payStep === 'confirm' && (
              <div className="card space-y-4 animate-fadeIn">
                <h3 className="section-title">Confirm Payment</h3>
                <div className="space-y-3 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
                  {[{ l: 'Student', v: 'Amara Uwimana' }, { l: 'Amount', v: '15,000 RWF' }, { l: 'Method', v: 'MTN Mobile Money' }, { l: 'Phone', v: '+250 788 000 000' }].map(r => (
                    <div key={r.l} className="flex justify-between text-sm">
                      <span className="text-gray-500 dark:text-gray-400">{r.l}</span>
                      <span className="font-semibold text-gray-800 dark:text-white">{r.v}</span>
                    </div>
                  ))}
                </div>
                <div><label className="label">MTN MoMo PIN</label><input type="password" className="input" placeholder="Enter your PIN" maxLength={4} /></div>
                <button onClick={() => setPayStep('done')} className="btn-primary w-full justify-center py-3">✅ Confirm & Pay</button>
                <button onClick={() => setPayStep('method')} className="btn-ghost w-full justify-center text-sm">← Back</button>
              </div>
            )}

            {payStep === 'done' && (
              <div className="card text-center py-8 animate-fadeIn">
                <div className="text-6xl mb-4">🎉</div>
                <h3 className="text-2xl font-black text-gray-800 dark:text-white mb-2">Payment Successful!</h3>
                <p className="text-gray-500 dark:text-gray-400 mb-2">15,000 RWF paid for Amara Uwimana</p>
                <p className="text-xs text-gray-400 mb-6">Transaction ID: TXN-2024-{Math.floor(Math.random()*100000)}</p>
                <div className="flex gap-3 justify-center">
                  <button onClick={() => setPayStep('details')} className="btn-secondary text-sm">Pay Again</button>
                  <button className="btn-primary text-sm">📥 Receipt</button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ANNOUNCEMENTS */}
      {page === 'announcements' && (
        <div className="dash-page">
          <div className="page-header"><h1 className="page-title">📢 School Announcements</h1></div>
          <div className="space-y-4 max-w-2xl">
            {[
              { title: 'End of Term Examinations Schedule', body: 'Dear Parents, final exams for Term 2 will be held from June 25–30. Please ensure your children are well prepared.', date: 'Jun 15', priority: 'urgent', from: 'Head Teacher' },
              { title: 'School Fees Reminder', body: 'Term 3 school fees are due by June 30, 2024. Kindly clear any outstanding balance to avoid your child being sent home.', date: 'Jun 12', priority: 'urgent', from: 'Finance Office' },
              { title: 'Term 3 Back to School', body: 'Term 3 registration begins July 1, 2024. Students should report with all required materials.', date: 'Jun 10', priority: 'normal', from: 'Administration' },
              { title: 'Parent-Teacher Meeting', body: 'We invite all parents for our quarterly meeting on June 22, 2024 at 2:00 PM in the school hall.', date: 'Jun 8', priority: 'normal', from: 'Head Teacher' },
            ].map((a, i) => (
              <div key={i} className="card">
                <div className="flex items-start justify-between flex-wrap gap-2 mb-2">
                  <h3 className="font-bold text-gray-800 dark:text-white">{a.title}</h3>
                  <span className={`badge ${a.priority === 'urgent' ? 'badge-red' : 'badge-blue'}`}>{a.priority}</span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 leading-relaxed">{a.body}</p>
                <p className="text-xs text-gray-400">📅 {a.date} • From: {a.from}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MESSAGES */}
      {page === 'messages' && (
        <div className="dash-page">
          <div className="page-header"><h1 className="page-title">💬 Messages</h1></div>
          <div className="grid lg:grid-cols-3 gap-5" style={{ height: 'calc(100vh - 200px)' }}>
            {/* Contacts */}
            <div className="card overflow-y-auto">
              <h3 className="section-title text-sm">Teachers</h3>
              <div className="space-y-2">
                {[
                  { name: 'Mrs. Uwase', subject: 'Physics', active: true },
                  { name: 'Mr. Nkurunziza', subject: 'Mathematics', active: false },
                  { name: 'Mr. Habimana', subject: 'Chemistry', active: false },
                ].map((t, i) => (
                  <div key={i} className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all ${i === 0 ? 'bg-primary-blue/10 dark:bg-primary-blue/20' : 'hover:bg-gray-50 dark:hover:bg-gray-800/50'}`}>
                    <div className="relative">
                      <div className="avatar h-9 w-9 text-xs">{t.name.split(' ').map(w=>w[0]).join('').slice(0,2)}</div>
                      {t.active && <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-green-500 border-2 border-white dark:border-card-dark" />}
                    </div>
                    <div>
                      <p className="font-medium text-sm text-gray-800 dark:text-white">{t.name}</p>
                      <p className="text-xs text-gray-400">{t.subject}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Chat */}
            <div className="card lg:col-span-2 flex flex-col">
              <div className="flex items-center gap-3 pb-4 mb-4 border-b border-gray-100 dark:border-border-dark">
                <div className="avatar h-9 w-9 text-xs">CU</div>
                <div><p className="font-semibold text-sm text-gray-800 dark:text-white">Mrs. Uwase</p><p className="text-xs text-green-500">● Online</p></div>
              </div>
              <div className="flex-1 overflow-y-auto space-y-3 mb-4">
                {chatMessages.map((m, i) => (
                  <div key={i} className={`flex gap-2 ${m.from === 'out' ? 'flex-row-reverse' : ''}`}>
                    {m.from === 'in' && <div className="avatar h-8 w-8 text-xs flex-shrink-0">{m.sender.split(' ').map(w=>w[0]).join('').slice(0,2)}</div>}
                    <div>
                      {m.from === 'in' && <p className="text-xs text-gray-400 mb-1 ml-1">{m.sender}</p>}
                      <div className={m.from === 'out' ? 'chat-bubble-out' : 'chat-bubble-in'}>{m.text}</div>
                      <p className="text-xs text-gray-400 mt-1 ml-1">{m.time}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex gap-2">
                <input value={chatInput} onChange={e => setChatInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && setChatInput('')} className="input flex-1" placeholder="Write a message to the teacher..." />
                <button onClick={() => setChatInput('')} className="btn-primary px-4">Send</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* NOTIFICATIONS */}
      {page === 'notifications' && (
        <div className="dash-page">
          <div className="page-header"><h1 className="page-title">🔔 Notifications</h1></div>
          <div className="space-y-3 max-w-2xl">
            {[
              { icon: '📢', text: 'New announcement: End of Term Exams Schedule', time: '2 hours ago', read: false },
              { icon: '🏆', text: 'Amara scored 92% in Chemistry Quiz — Excellent!', time: '5 hours ago', read: false },
              { icon: '📅', text: 'Parent-Teacher meeting scheduled for June 22', time: 'Yesterday', read: true },
              { icon: '💰', text: 'Payment received: 60,000 RWF for Term 2 fees', time: '3 days ago', read: true },
            ].map((n, i) => (
              <div key={i} className={`card flex items-start gap-4 cursor-pointer hover:shadow-md transition-all ${!n.read ? 'border-l-4 border-l-pink-500' : ''}`}>
                <span className="text-2xl">{n.icon}</span>
                <div className="flex-1">
                  <p className={`text-sm ${!n.read ? 'font-semibold text-gray-800 dark:text-white' : 'text-gray-600 dark:text-gray-400'}`}>{n.text}</p>
                  <p className="text-xs text-gray-400 mt-1">{n.time}</p>
                </div>
                {!n.read && <div className="h-2.5 w-2.5 rounded-full bg-pink-500 flex-shrink-0 mt-1" />}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SETTINGS */}
      {page === 'settings' && (
        <div className="dash-page">
          <div className="page-header"><h1 className="page-title">⚙️ Settings</h1></div>
          <div className="max-w-xl space-y-5">
            <div className="card space-y-3">
              <h3 className="section-title">My Profile</h3>
              <div><label className="label">Full Name</label><input className="input" defaultValue="Marie Uwimana" /></div>
              <div><label className="label">Email</label><input className="input" defaultValue="marie@parent.rw" /></div>
              <div><label className="label">Phone</label><input className="input" defaultValue="+250 788 000 000" /></div>
              <button className="btn-primary text-sm">Save Changes</button>
            </div>
            <div className="card space-y-3">
              <h3 className="section-title">Notification Preferences</h3>
              {['SMS alerts for exam results', 'Email for fee reminders', 'Push notifications for announcements'].map(p => (
                <div key={p} className="flex items-center justify-between">
                  <span className="text-sm text-gray-700 dark:text-gray-300">{p}</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" defaultChecked className="sr-only peer" />
                    <div className="w-10 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-pink-500" />
                  </label>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </DashLayout>
  )
}
