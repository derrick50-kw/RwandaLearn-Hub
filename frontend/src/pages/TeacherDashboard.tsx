import React, { useState } from 'react'
import DashLayout from '../components/DashLayout'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts'

const sidebarItems = [
  { icon: '📊', label: 'Dashboard', href: 'dashboard' },
  { icon: '📚', label: 'My Courses', href: 'courses' },
  { icon: '⬆️', label: 'Upload Content', href: 'upload' },
  { icon: '🎬', label: 'Live Classes', href: 'live' },
  { icon: '🧠', label: 'Create Quiz', href: 'quiz' },
  { icon: '📋', label: 'Exam Management', href: 'exams' },
  { icon: '📝', label: 'Submissions', href: 'submissions' },
  { icon: '📅', label: 'Attendance', href: 'attendance' },
  { icon: '📈', label: 'Performance', href: 'performance' },
  { icon: '🔔', label: 'Notifications', href: 'notifications', badge: 3 },
  { icon: '⚙️', label: 'Settings', href: 'settings' },
]

const classPerformance = [
  { name: 'S5A', avg: 78 }, { name: 'S5B', avg: 82 }, { name: 'S5C', avg: 74 },
  { name: 'S6A', avg: 85 }, { name: 'S6B', avg: 79 },
]

const weeklyActivity = [
  { day: 'Mon', lessons: 3, quizzes: 1 },
  { day: 'Tue', lessons: 2, quizzes: 2 },
  { day: 'Wed', lessons: 4, quizzes: 0 },
  { day: 'Thu', lessons: 3, quizzes: 1 },
  { day: 'Fri', lessons: 2, quizzes: 3 },
]

const students = [
  { name: 'Amara Uwimana', class: 'S5A', score: 87, status: 'excellent', attendance: '95%' },
  { name: 'Jean Paul Habimana', class: 'S5A', score: 74, status: 'good', attendance: '88%' },
  { name: 'Grace Mukamana', class: 'S5B', score: 92, status: 'excellent', attendance: '98%' },
  { name: 'Eric Nshimiyimana', class: 'S5B', score: 61, status: 'needs help', attendance: '75%' },
  { name: 'Diane Ingabire', class: 'S6A', score: 88, status: 'excellent', attendance: '92%' },
  { name: 'Patrick Nzeyimana', class: 'S6A', score: 55, status: 'at risk', attendance: '70%' },
]

const quizTemplate = { title: '', subject: 'Mathematics', duration: '30', questions: [{ q: '', opts: ['', '', '', ''], ans: 0 }] }

export default function TeacherDashboard() {
  const [page, setPage] = useState('dashboard')
  const [quiz, setQuiz] = useState(quizTemplate)
  const [uploadType, setUploadType] = useState<'pdf' | 'video' | 'assignment'>('pdf')
  const [scheduleForm, setScheduleForm] = useState({ subject: '', class: '', date: '', time: '', duration: '60' })

  const user = { name: 'Mr. Jean Nkurunziza', role: 'Mathematics Teacher', avatar: 'JN', school: 'GS Kigali' }

  const addQuestion = () => setQuiz(q => ({ ...q, questions: [...q.questions, { q: '', opts: ['', '', '', ''], ans: 0 }] }))

  return (
    <DashLayout sidebar={sidebarItems} role="Teacher" user={user} activePage={page} onPageChange={setPage}>

      {/* DASHBOARD */}
      {page === 'dashboard' && (
        <div className="dash-page">
          <div className="bg-gradient-to-r from-green-600 to-teal-600 rounded-2xl p-6 text-white mb-6 relative overflow-hidden">
            <div className="absolute right-0 top-0 opacity-10 text-[100px] -mt-4">👨🏫</div>
            <p className="text-white/70 text-sm mb-1">Good morning,</p>
            <h2 className="text-2xl font-black mb-1">{user.name}</h2>
            <p className="text-white/75 text-sm mb-4">Mathematics • {user.school}</p>
            <div className="flex gap-4">
              {[{ v: '5', l: 'Classes Today' }, { v: '142', l: 'Total Students' }, { v: '87%', l: 'Class Avg' }].map(s => (
                <div key={s.l} className="bg-white/15 rounded-xl px-4 py-2 text-center">
                  <p className="text-xl font-black">{s.v}</p>
                  <p className="text-xs text-white/70">{s.l}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {[
              { icon: '👥', label: 'Total Students', value: '142', sub: 'Across 5 classes', color: 'text-blue-600' },
              { icon: '📚', label: 'Active Courses', value: '6', sub: '3 subjects', color: 'text-green-600' },
              { icon: '📝', label: 'Pending Reviews', value: '18', sub: 'Submissions', color: 'text-yellow-600' },
              { icon: '🎬', label: 'Upcoming Classes', value: '3', sub: 'This week', color: 'text-purple-600' },
            ].map(s => (
              <div key={s.label} className="card">
                <span className="text-2xl">{s.icon}</span>
                <p className={`text-2xl font-black mt-2 ${s.color}`}>{s.value}</p>
                <p className="text-xs font-medium text-gray-700 dark:text-gray-300 mt-1">{s.label}</p>
                <p className="text-xs text-gray-400">{s.sub}</p>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            <div className="card">
              <h3 className="section-title">Class Performance Overview</h3>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={classPerformance}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                  <YAxis domain={[60, 100]} tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Bar dataKey="avg" fill="#1E88E5" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="card">
              <h3 className="section-title">Weekly Activity</h3>
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={weeklyActivity}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Line type="monotone" dataKey="lessons" stroke="#0F4C81" strokeWidth={2} dot={{ r: 4 }} />
                  <Line type="monotone" dataKey="quizzes" stroke="#FFC107" strokeWidth={2} dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {/* UPLOAD CONTENT */}
      {page === 'upload' && (
        <div className="dash-page">
          <div className="page-header"><h1 className="page-title">⬆️ Upload Content</h1></div>
          <div className="flex gap-2 mb-6">
            {(['pdf', 'video', 'assignment'] as const).map(t => (
              <button key={t} onClick={() => setUploadType(t)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${uploadType === t ? 'bg-primary-blue text-white' : 'bg-white dark:bg-card-dark border border-gray-200 dark:border-border-dark text-gray-600 dark:text-gray-400'}`}>
                {t === 'pdf' ? '📄 PDF / Notes' : t === 'video' ? '🎬 Video Lesson' : '📝 Assignment'}
              </button>
            ))}
          </div>

          <div className="max-w-2xl">
            <div className="card mb-5">
              <div className="border-2 border-dashed border-gray-200 dark:border-border-dark rounded-xl p-12 text-center hover:border-primary-blue transition-colors cursor-pointer group">
                <div className="text-5xl mb-3 group-hover:scale-110 transition-transform">
                  {uploadType === 'pdf' ? '📄' : uploadType === 'video' ? '🎬' : '📝'}
                </div>
                <p className="font-semibold text-gray-700 dark:text-gray-300 mb-1">
                  {uploadType === 'pdf' ? 'Drop PDF files here' : uploadType === 'video' ? 'Drop video files here' : 'Create assignment'}
                </p>
                <p className="text-sm text-gray-400 mb-4">
                  {uploadType === 'pdf' ? 'PDF, DOCX up to 50MB' : uploadType === 'video' ? 'MP4, MOV up to 500MB' : 'Fill in the form below'}
                </p>
                {uploadType !== 'assignment' && (
                  <button className="btn-primary text-sm">Browse Files</button>
                )}
              </div>
            </div>

            <div className="card space-y-4">
              <div><label className="label">Title</label><input className="input" placeholder="e.g. Calculus Integration Notes" /></div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="label">Subject</label>
                  <select className="select"><option>Mathematics</option><option>Physics</option><option>Chemistry</option></select>
                </div>
                <div><label className="label">Class / Level</label>
                  <select className="select"><option>S5A</option><option>S5B</option><option>S6A</option><option>All Classes</option></select>
                </div>
              </div>
              <div><label className="label">Description</label><textarea className="textarea" rows={3} placeholder="Brief description of the content..." /></div>
              {uploadType === 'assignment' && (
                <div><label className="label">Due Date</label><input type="datetime-local" className="input" /></div>
              )}
              <div className="flex gap-3">
                <button className="btn-primary flex-1 justify-center py-3">
                  {uploadType === 'pdf' ? '📤 Upload PDF' : uploadType === 'video' ? '📤 Upload Video' : '📝 Post Assignment'}
                </button>
                <button className="btn-secondary px-6">Save Draft</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* LIVE CLASSES */}
      {page === 'live' && (
        <div className="dash-page">
          <div className="page-header"><h1 className="page-title">🎬 Live Classes</h1><button className="btn-primary text-sm">+ Schedule New</button></div>
          <div className="max-w-xl mb-6">
            <div className="card space-y-4">
              <h3 className="section-title">Schedule a Live Class</h3>
              <div><label className="label">Subject</label>
                <select className="select" value={scheduleForm.subject} onChange={e => setScheduleForm(f => ({...f,subject:e.target.value}))}>
                  <option value="">Select subject</option><option>Mathematics</option><option>Physics</option><option>Chemistry</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="label">Class</label>
                  <select className="select"><option>S5A</option><option>S5B</option><option>S6A</option><option>All</option></select>
                </div>
                <div><label className="label">Duration (min)</label>
                  <input type="number" className="input" defaultValue="60" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="label">Date</label><input type="date" className="input" /></div>
                <div><label className="label">Time</label><input type="time" className="input" /></div>
              </div>
              <div><label className="label">Topic / Agenda</label><textarea className="textarea" rows={2} placeholder="What will you cover?" /></div>
              <button className="btn-primary w-full justify-center py-3">📅 Schedule Class</button>
            </div>
          </div>

          <h3 className="section-title">Scheduled Classes</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { subj: 'Mathematics', class: 'S5A', date: 'Today 2:00 PM', topic: 'Integration Techniques', status: 'live' },
              { subj: 'Mathematics', class: 'S5B', date: 'Wed 10:00 AM', topic: 'Differential Equations', status: 'scheduled' },
              { subj: 'Physics', class: 'S6A', date: 'Thu 9:00 AM', topic: 'Electromagnetism', status: 'scheduled' },
            ].map((cl, i) => (
              <div key={i} className="card-hover">
                <div className="flex items-start justify-between mb-2">
                  <span className={`badge ${cl.status === 'live' ? 'badge-red' : 'badge-blue'}`}>{cl.status === 'live' ? '● LIVE' : 'Scheduled'}</span>
                  <span className="badge-blue text-xs">{cl.class}</span>
                </div>
                <h4 className="font-bold text-gray-800 dark:text-white mb-1">{cl.subj}</h4>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">{cl.topic}</p>
                <p className="text-xs text-gray-400 mb-4">📅 {cl.date}</p>
                <div className="flex gap-2">
                  {cl.status === 'live' ? (
                    <button className="btn-danger w-full justify-center text-sm py-2">🔴 Start Live Now</button>
                  ) : (
                    <button className="btn-primary w-full justify-center text-sm py-2">Edit Schedule</button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* CREATE QUIZ */}
      {page === 'quiz' && (
        <div className="dash-page">
          <div className="page-header"><h1 className="page-title">🧠 Create Quiz</h1></div>
          <div className="max-w-2xl space-y-5">
            <div className="card space-y-4">
              <div><label className="label">Quiz Title</label><input className="input" value={quiz.title} onChange={e => setQuiz(q => ({...q,title:e.target.value}))} placeholder="e.g. Algebra Quiz 3" /></div>
              <div className="grid grid-cols-3 gap-4">
                <div><label className="label">Subject</label><select className="select"><option>Mathematics</option><option>Physics</option></select></div>
                <div><label className="label">Class</label><select className="select"><option>S5A</option><option>S5B</option><option>All</option></select></div>
                <div><label className="label">Duration (min)</label><input type="number" className="input" defaultValue="30" /></div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="label">Available From</label><input type="datetime-local" className="input" /></div>
                <div><label className="label">Deadline</label><input type="datetime-local" className="input" /></div>
              </div>
            </div>

            {quiz.questions.map((ques, qi) => (
              <div key={qi} className="card space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-gray-700 dark:text-gray-300 text-sm">Question {qi + 1}</span>
                  {quiz.questions.length > 1 && (
                    <button onClick={() => setQuiz(q => ({...q, questions: q.questions.filter((_, i) => i !== qi)}))}
                      className="text-red-400 hover:text-red-600 text-xs">Remove</button>
                  )}
                </div>
                <input className="input" value={ques.q} onChange={e => setQuiz(q => ({...q, questions: q.questions.map((qq, i) => i === qi ? {...qq, q: e.target.value} : qq)}))} placeholder="Enter your question here..." />
                <div className="grid grid-cols-2 gap-2">
                  {ques.opts.map((opt, oi) => (
                    <div key={oi} className="flex items-center gap-2">
                      <input type="radio" name={`ans-${qi}`} checked={ques.ans === oi} onChange={() => setQuiz(q => ({...q, questions: q.questions.map((qq, i) => i === qi ? {...qq, ans: oi} : qq)}))} className="text-primary-blue" />
                      <input className="input flex-1 text-sm py-2" value={opt} onChange={e => setQuiz(q => ({...q, questions: q.questions.map((qq, i) => i === qi ? {...qq, opts: qq.opts.map((o, j) => j === oi ? e.target.value : o)} : qq)}))} placeholder={`Option ${String.fromCharCode(65+oi)}`} />
                    </div>
                  ))}
                </div>
                <p className="text-xs text-gray-400">🟢 Radio = correct answer</p>
              </div>
            ))}

            <div className="flex gap-3">
              <button onClick={addQuestion} className="btn-secondary flex-1 justify-center py-3">+ Add Question</button>
              <button className="btn-primary flex-1 justify-center py-3">📤 Publish Quiz</button>
            </div>
          </div>
        </div>
      )}

      {/* SUBMISSIONS */}
      {page === 'submissions' && (
        <div className="dash-page">
          <div className="page-header"><h1 className="page-title">📝 Student Submissions</h1></div>
          <div className="card">
            <div className="flex items-center gap-4 mb-4 flex-wrap">
              <select className="select w-40"><option>All Classes</option><option>S5A</option><option>S5B</option></select>
              <select className="select w-48"><option>All Assignments</option><option>Integration Set 3</option></select>
              <div className="ml-auto"><span className="badge-gold">18 Pending Review</span></div>
            </div>
            <div className="table-wrapper">
              <table className="table">
                <thead>
                  <tr>
                    <th className="th">Student</th><th className="th">Assignment</th><th className="th">Class</th>
                    <th className="th">Submitted</th><th className="th">Status</th><th className="th">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map((s, i) => (
                    <tr key={i} className="tr-hover">
                      <td className="td">
                        <div className="flex items-center gap-2">
                          <div className="avatar h-7 w-7 text-xs">{s.name.split(' ').map(w=>w[0]).join('').slice(0,2)}</div>
                          <span className="font-medium text-sm">{s.name}</span>
                        </div>
                      </td>
                      <td className="td text-sm">Integration Set 3</td>
                      <td className="td"><span className="badge-blue">{s.class}</span></td>
                      <td className="td text-xs text-gray-400">Jun 18, 10:30 AM</td>
                      <td className="td"><span className={`badge ${i % 3 === 0 ? 'badge-green' : i % 3 === 1 ? 'badge-gold' : 'badge-blue'}`}>{i % 3 === 0 ? 'Graded' : i % 3 === 1 ? 'Pending' : 'Submitted'}</span></td>
                      <td className="td">
                        <div className="flex gap-1.5">
                          <button className="btn-ghost text-xs py-1 px-2">View</button>
                          <button className="btn-primary text-xs py-1 px-2">Grade</button>
                        </div>
                      </td>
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
          <div className="page-header">
            <h1 className="page-title">📅 Attendance</h1>
            <div className="flex gap-2">
              <input type="date" className="input w-40 text-sm" defaultValue="2024-06-18" />
              <select className="select w-32 text-sm"><option>S5A</option><option>S5B</option><option>S6A</option></select>
            </div>
          </div>
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-800 dark:text-white">S5A — June 18, 2024</h3>
              <div className="flex gap-3 text-sm">
                <span className="badge-green">Present: 38</span>
                <span className="badge-red">Absent: 4</span>
                <span className="badge-gold">Late: 3</span>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {students.concat(students).slice(0,12).map((s, i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
                  <div className="flex items-center gap-2">
                    <div className="avatar h-7 w-7 text-xs">{s.name.split(' ').map(w=>w[0]).join('').slice(0,2)}</div>
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300 truncate max-w-[120px]">{s.name}</span>
                  </div>
                  <div className="flex gap-1">
                    {['P','A','L'].map(status => (
                      <button key={status} className={`h-7 w-7 rounded-lg text-xs font-bold transition-all ${status==='P'&&i%4!==3&&i%7!==5?'bg-green-500 text-white':status==='A'&&i%7===5?'bg-red-500 text-white':status==='L'&&i%4===3?'bg-yellow-500 text-white':'bg-gray-200 dark:bg-gray-700 text-gray-400'}`}>{status}</button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 flex gap-3">
              <button className="btn-primary text-sm">Save Attendance</button>
              <button className="btn-secondary text-sm">📥 Export</button>
            </div>
          </div>
        </div>
      )}

      {/* PERFORMANCE */}
      {page === 'performance' && (
        <div className="dash-page">
          <div className="page-header"><h1 className="page-title">📈 Performance Reports</h1><button className="btn-secondary text-sm">📥 Export PDF</button></div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {[
              { l: 'Class Average', v: '79%', i: '📊', c: 'text-blue-600' },
              { l: 'Pass Rate', v: '94%', i: '✅', c: 'text-green-600' },
              { l: 'Top Score', v: '97%', i: '🏆', c: 'text-yellow-600' },
              { l: 'Needs Attention', v: '6', i: '⚠️', c: 'text-red-600' },
            ].map(s => (
              <div key={s.l} className="card text-center">
                <span className="text-3xl">{s.i}</span>
                <p className={`text-xl font-black mt-2 ${s.c}`}>{s.v}</p>
                <p className="text-xs text-gray-500 mt-1">{s.l}</p>
              </div>
            ))}
          </div>
          <div className="card mb-6">
            <h3 className="section-title">Student Performance Breakdown</h3>
            <div className="table-wrapper">
              <table className="table">
                <thead><tr><th className="th">Student</th><th className="th">Class</th><th className="th">Avg Score</th><th className="th">Attendance</th><th className="th">Status</th><th className="th">Action</th></tr></thead>
                <tbody>
                  {students.map((s, i) => (
                    <tr key={i} className="tr-hover">
                      <td className="td font-medium">{s.name}</td>
                      <td className="td"><span className="badge-blue">{s.class}</span></td>
                      <td className="td"><span className="font-bold text-primary-blue dark:text-light-blue">{s.score}%</span></td>
                      <td className="td">{s.attendance}</td>
                      <td className="td"><span className={`badge ${s.status === 'excellent' ? 'badge-green' : s.status === 'good' ? 'badge-blue' : s.status === 'needs help' ? 'badge-gold' : 'badge-red'}`}>{s.status}</span></td>
                      <td className="td"><button className="btn-ghost text-xs py-1 px-2">Message</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* EXAMS */}
      {page === 'exams' && (
        <div className="dash-page">
          <div className="page-header"><h1 className="page-title">📋 Exam Management</h1><button className="btn-primary text-sm">+ Create Exam</button></div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-6">
            {[
              { title: 'Mid-Term Exam', subject: 'Mathematics', class: 'S5A & S5B', date: 'June 25', status: 'draft', q: 50 },
              { title: 'Practical Quiz', subject: 'Mathematics', class: 'S6A', date: 'June 28', status: 'published', q: 20 },
              { title: 'End of Term', subject: 'Physics', class: 'S5A', date: 'July 5', status: 'draft', q: 60 },
            ].map((ex, i) => (
              <div key={i} className="card-hover">
                <div className="flex items-start justify-between mb-3">
                  <span className={`badge ${ex.status === 'published' ? 'badge-green' : 'badge-gold'}`}>{ex.status}</span>
                  <span className="text-xs text-gray-400">{ex.q} questions</span>
                </div>
                <h3 className="font-bold text-gray-800 dark:text-white mb-1">{ex.title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">{ex.subject} • {ex.class}</p>
                <p className="text-xs text-gray-400 mb-4">📅 {ex.date}</p>
                <div className="flex gap-2">
                  <button className="btn-secondary flex-1 justify-center text-xs py-2">Edit</button>
                  {ex.status === 'draft' ? (
                    <button className="btn-primary flex-1 justify-center text-xs py-2">Publish</button>
                  ) : (
                    <button className="btn-ghost flex-1 justify-center text-xs py-2">Results</button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* NOTIFICATIONS */}
      {page === 'notifications' && (
        <div className="dash-page">
          <div className="page-header"><h1 className="page-title">🔔 Notifications</h1></div>
          <div className="space-y-3 max-w-2xl">
            {[
              { icon: '📝', text: '18 students submitted the Integration assignment', time: '1 hour ago', read: false },
              { icon: '❓', text: 'Student Eric Nshimiyimana requested exam reassessment', time: '3 hours ago', read: false },
              { icon: '📢', text: 'Head Teacher approved your live class schedule', time: 'Yesterday', read: false },
              { icon: '📊', text: 'Monthly performance report is ready to download', time: '2 days ago', read: true },
            ].map((n, i) => (
              <div key={i} className={`card flex items-start gap-4 cursor-pointer hover:shadow-md transition-all ${!n.read ? 'border-l-4 border-l-green-500' : ''}`}>
                <span className="text-2xl">{n.icon}</span>
                <div className="flex-1">
                  <p className={`text-sm ${!n.read ? 'font-semibold text-gray-800 dark:text-white' : 'text-gray-600 dark:text-gray-400'}`}>{n.text}</p>
                  <p className="text-xs text-gray-400 mt-1">{n.time}</p>
                </div>
                {!n.read && <div className="h-2.5 w-2.5 rounded-full bg-green-500 flex-shrink-0 mt-1" />}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* MY COURSES */}
      {page === 'courses' && (
        <div className="dash-page">
          <div className="page-header"><h1 className="page-title">📚 My Courses</h1><button className="btn-primary text-sm">+ New Course</button></div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { title: 'Advanced Calculus', class: 'S5A & S5B', students: 89, lessons: 12, icon: '📐', color: 'from-blue-500 to-blue-700' },
              { title: 'Statistics & Probability', class: 'S6A', students: 42, lessons: 8, icon: '📊', color: 'from-purple-500 to-purple-700' },
              { title: 'Algebra Fundamentals', class: 'S5B', students: 45, lessons: 10, icon: '✏️', color: 'from-green-500 to-teal-600' },
            ].map(c => (
              <div key={c.title} className="card-hover group">
                <div className={`h-20 rounded-xl bg-gradient-to-br ${c.color} flex items-center justify-center text-4xl mb-4 group-hover:scale-105 transition-transform`}>{c.icon}</div>
                <h3 className="font-bold text-gray-800 dark:text-white mb-1">{c.title}</h3>
                <p className="text-xs text-gray-400 mb-3">{c.class} • {c.lessons} lessons</p>
                <div className="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-border-dark">
                  <span className="text-xs text-gray-500">👥 {c.students} students</span>
                  <button className="btn-primary text-xs py-1.5 px-3">Manage</button>
                </div>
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
              <h3 className="section-title">Profile</h3>
              <div className="flex items-center gap-4 mb-4">
                <div className="avatar h-16 w-16 text-xl">JN</div>
                <div><p className="font-bold text-gray-800 dark:text-white">Mr. Jean Nkurunziza</p><p className="text-sm text-gray-400">Mathematics Teacher • GS Kigali</p></div>
              </div>
              <div><label className="label">Full Name</label><input className="input" defaultValue="Mr. Jean Nkurunziza" /></div>
              <div><label className="label">Email</label><input className="input" defaultValue="j.nkurunziza@gskigali.rw" /></div>
              <div><label className="label">Subjects</label><input className="input" defaultValue="Mathematics, Physics" /></div>
              <button className="btn-primary text-sm">Save Changes</button>
            </div>
          </div>
        </div>
      )}
    </DashLayout>
  )
}
