import React, { useState } from 'react'
import DashLayout from '../components/DashLayout'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'

const sidebarItems = [
  { icon: '📊', label: 'Dashboard', href: 'dashboard' },
  { icon: '📈', label: 'Performance', href: 'performance' },
  { icon: '📝', label: 'Marks Overview', href: 'marks' },
  { icon: '🔄', label: 'Reassessments', href: 'reassess', badge: 3 },
  { icon: '📅', label: 'Attendance', href: 'attendance' },
  { icon: '⚠️', label: 'Discipline', href: 'discipline' },
  { icon: '🏆', label: 'Certificates', href: 'certificates' },
  { icon: '👨🏫', label: 'Teacher Activity', href: 'teachers' },
  { icon: '🔔', label: 'Notifications', href: 'notifications', badge: 2 },
  { icon: '⚙️', label: 'Settings', href: 'settings' },
]

const subjectMarks = [
  { subject: 'Mathematics', avg: 78, highest: 97, lowest: 45, pass: 88 },
  { subject: 'Physics', avg: 74, highest: 95, lowest: 38, pass: 82 },
  { subject: 'Chemistry', avg: 81, highest: 99, lowest: 52, pass: 91 },
  { subject: 'Biology', avg: 76, highest: 94, lowest: 41, pass: 85 },
  { subject: 'English', avg: 85, highest: 98, lowest: 60, pass: 96 },
]

const students = [
  { name: 'Amara Uwimana', gender: 'F', avg: 87, rank: 1, attendance: '95%', status: 'excellent' },
  { name: 'Grace Mukamana', gender: 'F', avg: 92, rank: 1, attendance: '98%', status: 'excellent' },
  { name: 'Jean Paul H.', gender: 'M', avg: 74, rank: 8, attendance: '88%', status: 'good' },
  { name: 'Eric Nshimi.', gender: 'M', avg: 61, rank: 22, attendance: '75%', status: 'needs help' },
  { name: 'Diane Ingabire', gender: 'F', avg: 88, rank: 2, attendance: '92%', status: 'excellent' },
  { name: 'Patrick Nzey.', gender: 'M', avg: 55, rank: 35, attendance: '70%', status: 'at risk' },
]

const disciplineData = [
  { name: 'Late Coming', value: 12, color: '#FFC107' },
  { name: 'Absent', value: 5, color: '#EF5350' },
  { name: 'Misconduct', value: 3, color: '#7E57C2' },
  { name: 'Dress Code', value: 2, color: '#26A69A' },
]

export default function ClassTeacherDashboard() {
  const [page, setPage] = useState('dashboard')
  const user = { name: 'Mrs. Alice Ingabire', role: 'Class Teacher — S5A', avatar: 'AI', school: 'Class S5A • 45 Students' }

  return (
    <DashLayout sidebar={sidebarItems} role="Class Teacher" user={user} activePage={page} onPageChange={setPage}>

      {/* DASHBOARD */}
      {page === 'dashboard' && (
        <div className="dash-page">
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-6 text-white mb-6 relative overflow-hidden">
            <div className="absolute right-0 top-0 opacity-10 text-[100px] -mt-4">📋</div>
            <p className="text-white/70 text-sm mb-1">Class Teacher Dashboard</p>
            <h2 className="text-2xl font-black mb-1">{user.name}</h2>
            <p className="text-white/75 text-sm mb-4">S5A PCM • GS Kigali</p>
            <div className="flex gap-4">
              {[{ v: '45', l: 'Students' }, { v: '28F/17M', l: 'Gender' }, { v: '79%', l: 'Class Avg' }].map(s => (
                <div key={s.l} className="bg-white/15 rounded-xl px-4 py-2 text-center">
                  <p className="text-xl font-black">{s.v}</p>
                  <p className="text-xs text-white/70">{s.l}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {[
              { icon: '👥', label: 'Total Students', value: '45', c: 'text-blue-600' },
              { icon: '✅', label: 'Pass Rate', value: '89%', c: 'text-green-600' },
              { icon: '⚠️', label: 'At Risk', value: '4', c: 'text-red-600' },
              { icon: '🔄', label: 'Reassess Requests', value: '3', c: 'text-yellow-600' },
            ].map(s => (
              <div key={s.label} className="card">
                <span className="text-2xl">{s.icon}</span>
                <p className={`text-2xl font-black mt-2 ${s.c}`}>{s.value}</p>
                <p className="text-xs text-gray-500 mt-1">{s.label}</p>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            <div className="card">
              <h3 className="section-title">Subject Average Scores</h3>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={subjectMarks}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="subject" tick={{ fontSize: 10 }} />
                  <YAxis domain={[50, 100]} tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Bar dataKey="avg" fill="#7C3AED" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="card">
              <h3 className="section-title">Discipline Issues</h3>
              <div className="flex items-center gap-6">
                <ResponsiveContainer width="50%" height={160}>
                  <PieChart>
                    <Pie data={disciplineData} cx="50%" cy="50%" innerRadius={45} outerRadius={70} dataKey="value">
                      {disciplineData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div className="space-y-2">
                  {disciplineData.map(d => (
                    <div key={d.name} className="flex items-center gap-2 text-sm">
                      <div className="h-3 w-3 rounded-full flex-shrink-0" style={{ background: d.color }} />
                      <span className="text-gray-600 dark:text-gray-400">{d.name}</span>
                      <span className="font-bold text-gray-800 dark:text-white ml-auto">{d.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MARKS OVERVIEW */}
      {page === 'marks' && (
        <div className="dash-page">
          <div className="page-header">
            <h1 className="page-title">📝 Marks Overview — S5A</h1>
            <button className="btn-secondary text-sm">📥 Export Marks</button>
          </div>
          <div className="card mb-5">
            <div className="table-wrapper">
              <table className="table">
                <thead>
                  <tr>
                    <th className="th">Student</th>
                    {subjectMarks.map(s => <th key={s.subject} className="th">{s.subject.slice(0,4)}</th>)}
                    <th className="th">Average</th>
                    <th className="th">Rank</th>
                    <th className="th">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map((s, i) => (
                    <tr key={i} className="tr-hover">
                      <td className="td font-medium text-sm">{s.name}</td>
                      {subjectMarks.map((sub, j) => (
                        <td key={j} className="td text-center">
                          <span className={`text-sm font-semibold ${s.avg + (j - 2) * 3 >= 80 ? 'text-green-600' : s.avg + (j - 2) * 3 >= 60 ? 'text-blue-600' : 'text-red-500'}`}>
                            {Math.min(100, Math.max(40, s.avg + (j - 2) * 3))}
                          </span>
                        </td>
                      ))}
                      <td className="td text-center font-bold text-primary-blue dark:text-light-blue">{s.avg}%</td>
                      <td className="td text-center"><span className="badge-blue">#{s.rank}</span></td>
                      <td className="td"><span className={`badge ${s.status === 'excellent' ? 'badge-green' : s.status === 'good' ? 'badge-blue' : s.status === 'needs help' ? 'badge-gold' : 'badge-red'}`}>{s.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* REASSESSMENTS */}
      {page === 'reassess' && (
        <div className="dash-page">
          <div className="page-header"><h1 className="page-title">🔄 Reassessment Requests</h1></div>
          <div className="space-y-4 max-w-2xl">
            {[
              { student: 'Eric Nshimiyimana', subject: 'Physics', exam: 'Mid-Term', score: 38, reason: 'Was sick during exam, requesting re-sit', date: 'Jun 15', status: 'pending' },
              { student: 'Patrick Nzeyimana', subject: 'Mathematics', exam: 'Quiz 2', score: 45, reason: 'Technical issues during online exam', date: 'Jun 12', status: 'pending' },
              { student: 'Jean Paul Habimana', subject: 'Chemistry', exam: 'Mock Exam', score: 55, reason: 'Believes marking was incorrect', date: 'Jun 10', status: 'approved' },
            ].map((r, i) => (
              <div key={i} className={`card border-l-4 ${r.status === 'approved' ? 'border-l-green-500' : 'border-l-yellow-500'}`}>
                <div className="flex items-start justify-between flex-wrap gap-2 mb-3">
                  <div>
                    <p className="font-bold text-gray-800 dark:text-white">{r.student}</p>
                    <p className="text-sm text-gray-500">{r.subject} — {r.exam} • Score: <strong className="text-red-500">{r.score}%</strong></p>
                  </div>
                  <span className={`badge ${r.status === 'approved' ? 'badge-green' : 'badge-gold'}`}>{r.status}</span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg italic">"{r.reason}"</p>
                <p className="text-xs text-gray-400 mb-3">Submitted: {r.date}</p>
                {r.status === 'pending' && (
                  <div className="flex gap-2">
                    <button className="btn-primary flex-1 justify-center text-sm py-2">✅ Approve</button>
                    <button className="btn-danger flex-1 justify-center text-sm py-2">❌ Reject</button>
                    <button className="btn-ghost flex-1 justify-center text-sm py-2">Forward to Admin</button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ATTENDANCE */}
      {page === 'attendance' && (
        <div className="dash-page">
          <div className="page-header"><h1 className="page-title">📅 Attendance Report — S5A</h1><button className="btn-secondary text-sm">📥 Export</button></div>
          <div className="grid grid-cols-3 gap-4 mb-6">
            {[{ l: 'Average Attendance', v: '88%', i: '📊', c: 'text-green-600' }, { l: 'Perfect Attendance', v: '12', i: '⭐', c: 'text-blue-600' }, { l: 'Below 75%', v: '4', i: '⚠️', c: 'text-red-600' }].map(s => (
              <div key={s.l} className="card text-center"><span className="text-2xl">{s.i}</span><p className={`text-2xl font-black mt-2 ${s.c}`}>{s.v}</p><p className="text-xs text-gray-500 mt-1">{s.l}</p></div>
            ))}
          </div>
          <div className="card">
            <div className="table-wrapper">
              <table className="table">
                <thead><tr><th className="th">Student</th><th className="th">Present</th><th className="th">Absent</th><th className="th">Late</th><th className="th">Rate</th><th className="th">Status</th></tr></thead>
                <tbody>
                  {students.map((s, i) => (
                    <tr key={i} className="tr-hover">
                      <td className="td font-medium">{s.name}</td>
                      <td className="td text-green-600 font-semibold">{40 - i}</td>
                      <td className="td text-red-500 font-semibold">{i + 1}</td>
                      <td className="td text-yellow-600 font-semibold">{i % 3}</td>
                      <td className="td"><div className="flex items-center gap-2"><div className="progress-bar w-16"><div className="progress-fill" style={{ width: s.attendance }} /></div><span className="text-sm font-semibold">{s.attendance}</span></div></td>
                      <td className="td"><span className={`badge ${parseInt(s.attendance) >= 90 ? 'badge-green' : parseInt(s.attendance) >= 75 ? 'badge-blue' : 'badge-red'}`}>{parseInt(s.attendance) >= 90 ? 'Good' : parseInt(s.attendance) >= 75 ? 'Fair' : 'Poor'}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* DISCIPLINE */}
      {page === 'discipline' && (
        <div className="dash-page">
          <div className="page-header"><h1 className="page-title">⚠️ Discipline Reports</h1><button className="btn-primary text-sm">+ New Report</button></div>
          <div className="space-y-4">
            {[
              { student: 'Patrick Nzeyimana', type: 'Late Coming', desc: 'Arrived 30 minutes late without valid reason', date: 'Jun 18', action: 'Warning issued', severity: 'medium' },
              { student: 'Eric Nshimiyimana', type: 'Absent Without Leave', desc: 'Missed 3 consecutive days without notification', date: 'Jun 15', action: 'Parents contacted', severity: 'high' },
              { student: 'Jean Paul H.', type: 'Dress Code Violation', desc: 'Not in proper school uniform', date: 'Jun 12', action: 'Verbal warning', severity: 'low' },
            ].map((d, i) => (
              <div key={i} className="card flex items-start gap-4">
                <div className={`h-10 w-10 rounded-xl flex items-center justify-center text-xl flex-shrink-0 ${d.severity === 'high' ? 'bg-red-100 dark:bg-red-900/30' : d.severity === 'medium' ? 'bg-yellow-100 dark:bg-yellow-900/30' : 'bg-gray-100 dark:bg-gray-800'}`}>
                  {d.severity === 'high' ? '🚨' : d.severity === 'medium' ? '⚠️' : 'ℹ️'}
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between flex-wrap gap-2">
                    <div>
                      <p className="font-semibold text-gray-800 dark:text-white">{d.student}</p>
                      <p className="text-sm text-gray-500">{d.type} • {d.date}</p>
                    </div>
                    <span className={`badge ${d.severity === 'high' ? 'badge-red' : d.severity === 'medium' ? 'badge-gold' : 'badge-blue'}`}>{d.severity}</span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">{d.desc}</p>
                  <p className="text-xs text-gray-400 mt-1">Action: {d.action}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* CERTIFICATES */}
      {page === 'certificates' && (
        <div className="dash-page">
          <div className="page-header"><h1 className="page-title">🏆 Certificate Requests</h1></div>
          <div className="card">
            <div className="table-wrapper">
              <table className="table">
                <thead><tr><th className="th">Student</th><th className="th">Certificate Type</th><th className="th">Requested</th><th className="th">Status</th><th className="th">Actions</th></tr></thead>
                <tbody>
                  {[
                    { name: 'Amara Uwimana', type: 'Academic Excellence', date: 'Jun 10', status: 'approved' },
                    { name: 'Grace Mukamana', type: 'Top Student Award', date: 'Jun 12', status: 'pending' },
                    { name: 'Diane Ingabire', type: 'Best in Science', date: 'Jun 14', status: 'pending' },
                  ].map((c, i) => (
                    <tr key={i} className="tr-hover">
                      <td className="td font-medium">{c.name}</td>
                      <td className="td">{c.type}</td>
                      <td className="td text-xs text-gray-400">{c.date}</td>
                      <td className="td"><span className={`badge ${c.status === 'approved' ? 'badge-green' : 'badge-gold'}`}>{c.status}</span></td>
                      <td className="td">
                        {c.status === 'pending' ? (
                          <div className="flex gap-2">
                            <button className="btn-primary text-xs py-1 px-3">Approve</button>
                            <button className="btn-ghost text-xs py-1 px-3">Forward</button>
                          </div>
                        ) : (
                          <button className="btn-secondary text-xs py-1 px-3">📥 Download</button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TEACHER ACTIVITY */}
      {page === 'teachers' && (
        <div className="dash-page">
          <div className="page-header"><h1 className="page-title">👨🏫 Teacher Activity — S5A</h1></div>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { name: 'Mr. Nkurunziza', subject: 'Mathematics', lessons: 12, lastActive: 'Today', quizzes: 4, attendance: '98%' },
              { name: 'Mrs. Uwase', subject: 'Physics', lessons: 10, lastActive: 'Yesterday', quizzes: 3, attendance: '95%' },
              { name: 'Mr. Habimana', subject: 'Chemistry', lessons: 11, lastActive: 'Today', quizzes: 5, attendance: '100%' },
              { name: 'Mrs. Mukamana', subject: 'Biology', lessons: 9, lastActive: '2 days ago', quizzes: 2, attendance: '90%' },
            ].map((t, i) => (
              <div key={i} className="card">
                <div className="flex items-center gap-3 mb-4">
                  <div className="avatar h-10 w-10 text-sm">{t.name.split(' ').map(w=>w[0]).join('').slice(0,2)}</div>
                  <div>
                    <p className="font-semibold text-gray-800 dark:text-white">{t.name}</p>
                    <p className="text-xs text-gray-400">{t.subject}</p>
                  </div>
                  <span className="ml-auto badge-green text-xs">Active</span>
                </div>
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-2"><p className="font-bold text-gray-800 dark:text-white text-sm">{t.lessons}</p><p className="text-xs text-gray-400">Lessons</p></div>
                  <div className="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-2"><p className="font-bold text-gray-800 dark:text-white text-sm">{t.quizzes}</p><p className="text-xs text-gray-400">Quizzes</p></div>
                  <div className="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-2"><p className="font-bold text-gray-800 dark:text-white text-sm">{t.attendance}</p><p className="text-xs text-gray-400">Attendance</p></div>
                </div>
                <p className="text-xs text-gray-400 mt-3">Last active: {t.lastActive}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* PERFORMANCE */}
      {page === 'performance' && (
        <div className="dash-page">
          <div className="page-header"><h1 className="page-title">📈 Student Performance</h1></div>
          <div className="card">
            <div className="table-wrapper">
              <table className="table">
                <thead><tr><th className="th">Student</th><th className="th">Gender</th><th className="th">Average</th><th className="th">Rank</th><th className="th">Attendance</th><th className="th">Status</th></tr></thead>
                <tbody>
                  {students.map((s, i) => (
                    <tr key={i} className="tr-hover">
                      <td className="td font-medium">{s.name}</td>
                      <td className="td"><span className={`badge ${s.gender === 'F' ? 'badge-purple' : 'badge-blue'}`}>{s.gender}</span></td>
                      <td className="td font-bold text-primary-blue dark:text-light-blue">{s.avg}%</td>
                      <td className="td">#{s.rank}</td>
                      <td className="td">{s.attendance}</td>
                      <td className="td"><span className={`badge ${s.status === 'excellent' ? 'badge-green' : s.status === 'good' ? 'badge-blue' : s.status === 'needs help' ? 'badge-gold' : 'badge-red'}`}>{s.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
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
              { icon: '🔄', text: 'Eric Nshimiyimana submitted a reassessment request for Physics', time: '2 hours ago', read: false },
              { icon: '⚠️', text: 'Patrick Nzeyimana attendance dropped below 75%', time: 'Yesterday', read: false },
              { icon: '📊', text: 'Term 2 marks entry deadline is June 30', time: '2 days ago', read: true },
            ].map((n, i) => (
              <div key={i} className={`card flex items-start gap-4 ${!n.read ? 'border-l-4 border-l-indigo-500' : ''}`}>
                <span className="text-2xl">{n.icon}</span>
                <div className="flex-1">
                  <p className={`text-sm ${!n.read ? 'font-semibold text-gray-800 dark:text-white' : 'text-gray-600 dark:text-gray-400'}`}>{n.text}</p>
                  <p className="text-xs text-gray-400 mt-1">{n.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {page === 'settings' && (
        <div className="dash-page">
          <div className="page-header"><h1 className="page-title">⚙️ Settings</h1></div>
          <div className="max-w-xl card space-y-3">
            <h3 className="section-title">Profile</h3>
            <div><label className="label">Full Name</label><input className="input" defaultValue="Mrs. Alice Ingabire" /></div>
            <div><label className="label">Email</label><input className="input" defaultValue="a.ingabire@gskigali.rw" /></div>
            <div><label className="label">Class Assigned</label><input className="input" defaultValue="S5A — PCM" /></div>
            <button className="btn-primary text-sm">Save Changes</button>
          </div>
        </div>
      )}
    </DashLayout>
  )
}
