import React, { useState } from 'react'
import DashLayout from '../components/DashLayout'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area, LineChart, Line } from 'recharts'

const sidebarItems = [
  { icon: '📊', label: 'Dashboard', href: 'dashboard' },
  { icon: '🎓', label: 'Students', href: 'students' },
  { icon: '👨🏫', label: 'Teachers', href: 'teachers' },
  { icon: '👨👩👧', label: 'Parents', href: 'parents' },
  { icon: '📚', label: 'Courses', href: 'courses' },
  { icon: '🎬', label: 'Live Approvals', href: 'approvals', badge: 4 },
  { icon: '🏆', label: 'Certificates', href: 'certificates' },
  { icon: '📢', label: 'Announcements', href: 'announcements' },
  { icon: '📈', label: 'Reports', href: 'reports' },
  { icon: '👁', label: 'Activity Monitor', href: 'activity' },
  { icon: '🔔', label: 'Notifications', href: 'notifications', badge: 5 },
  { icon: '⚙️', label: 'Settings', href: 'settings' },
]

const enrollmentData = [
  { month: 'Jan', students: 380 }, { month: 'Feb', students: 392 }, { month: 'Mar', students: 405 },
  { month: 'Apr', students: 410 }, { month: 'May', students: 438 }, { month: 'Jun', students: 452 },
]

const genderData = [
  { name: 'Girls', value: 248, color: '#EC407A' },
  { name: 'Boys', value: 204, color: '#1E88E5' },
]

const levelData = [
  { level: "O'Level", count: 180 }, { level: "A'Level", count: 160 }, { level: 'TVET', count: 112 },
]

const classPerf = [
  { class: 'S1', avg: 74 }, { class: 'S2', avg: 77 }, { class: 'S3', avg: 79 },
  { class: 'S4', avg: 81 }, { class: 'S5', avg: 83 }, { class: 'S6', avg: 85 },
]

const teachers = [
  { name: 'Mr. Jean Nkurunziza', subject: 'Mathematics', classes: 5, students: 142, status: 'active', lastActive: 'Today' },
  { name: 'Mrs. Claire Uwase', subject: 'Physics', classes: 4, students: 118, status: 'active', lastActive: 'Today' },
  { name: 'Mr. Eric Habimana', subject: 'Chemistry', classes: 5, students: 142, status: 'active', lastActive: 'Yesterday' },
  { name: 'Mrs. Diane Mukamana', subject: 'Biology', classes: 3, students: 89, status: 'active', lastActive: 'Today' },
  { name: 'Mr. Paul Bizimana', subject: 'English', classes: 6, students: 168, status: 'inactive', lastActive: '3 days ago' },
]

const students = [
  { name: 'Amara Uwimana', class: 'S5A', level: "A'Level", gender: 'F', avg: 87, status: 'active' },
  { name: 'Grace Mukamana', class: 'S5B', level: "A'Level", gender: 'F', avg: 92, status: 'active' },
  { name: 'Eric Nshimiyimana', class: 'S4A', level: "O'Level", gender: 'M', avg: 61, status: 'active' },
  { name: 'Patrick Nzeyimana', class: 'S6A', level: "A'Level", gender: 'M', avg: 55, status: 'at risk' },
  { name: 'Diane Ingabire', class: 'S6A', level: "A'Level", gender: 'F', avg: 88, status: 'active' },
]

export default function AdminDashboard() {
  const [page, setPage] = useState('dashboard')
  const [announcement, setAnnouncement] = useState({ title: '', body: '', audience: 'all', priority: 'normal' })
  const user = { name: 'Dr. Samuel Karenzi', role: 'Head Teacher / Admin', avatar: 'SK', school: 'GS Kigali' }

  return (
    <DashLayout sidebar={sidebarItems} role="Admin" user={user} activePage={page} onPageChange={setPage}>

      {/* DASHBOARD */}
      {page === 'dashboard' && (
        <div className="dash-page">
          <div className="bg-gradient-to-r from-primary-blue via-[#1565C0] to-light-blue rounded-2xl p-6 text-white mb-6 relative overflow-hidden">
            <div className="absolute right-0 top-0 opacity-10 text-[100px] -mt-4">🏫</div>
            <p className="text-white/70 text-sm mb-1">Admin Dashboard</p>
            <h2 className="text-2xl font-black mb-1">{user.name}</h2>
            <p className="text-white/75 text-sm mb-4">Head Teacher • {user.school}</p>
            <div className="flex flex-wrap gap-4">
              {[{ v: '452', l: 'Total Students' }, { v: '28', l: 'Teachers' }, { v: '15', l: 'Classes' }, { v: '82%', l: 'Pass Rate' }].map(s => (
                <div key={s.l} className="bg-white/15 rounded-xl px-4 py-2 text-center">
                  <p className="text-xl font-black">{s.v}</p>
                  <p className="text-xs text-white/70">{s.l}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Stat Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {[
              { icon: '🎓', label: 'Total Students', value: '452', sub: '248 Girls • 204 Boys', c: 'text-blue-600' },
              { icon: '👨🏫', label: 'Total Teachers', value: '28', sub: '16 Female • 12 Male', c: 'text-green-600' },
              { icon: '📚', label: 'Active Courses', value: '94', sub: 'Across all levels', c: 'text-purple-600' },
              { icon: '🏆', label: 'Certificates Issued', value: '128', sub: 'This term', c: 'text-yellow-600' },
            ].map(s => (
              <div key={s.label} className="card">
                <span className="text-2xl">{s.icon}</span>
                <p className={`text-2xl font-black mt-2 ${s.c}`}>{s.value}</p>
                <p className="text-xs font-semibold text-gray-700 dark:text-gray-300 mt-1">{s.label}</p>
                <p className="text-xs text-gray-400">{s.sub}</p>
              </div>
            ))}
          </div>

          {/* Charts Row */}
          <div className="grid lg:grid-cols-3 gap-6 mb-6">
            <div className="card lg:col-span-2">
              <h3 className="section-title">Student Enrollment Trend</h3>
              <ResponsiveContainer width="100%" height={200}>
                <AreaChart data={enrollmentData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Area type="monotone" dataKey="students" stroke="#0F4C81" fill="#0F4C81" fillOpacity={0.1} strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="card">
              <h3 className="section-title">Gender Distribution</h3>
              <ResponsiveContainer width="100%" height={130}>
                <PieChart>
                  <Pie data={genderData} cx="50%" cy="50%" innerRadius={40} outerRadius={60} dataKey="value">
                    {genderData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex justify-center gap-4 mt-2">
                {genderData.map(g => (
                  <div key={g.name} className="flex items-center gap-1.5 text-sm">
                    <div className="h-3 w-3 rounded-full" style={{ background: g.color }} />
                    <span className="text-gray-600 dark:text-gray-400">{g.name}: <strong>{g.value}</strong></span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            <div className="card">
              <h3 className="section-title">Students by Level</h3>
              <ResponsiveContainer width="100%" height={160}>
                <BarChart data={levelData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="level" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Bar dataKey="count" fill="#FFC107" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="card">
              <h3 className="section-title">Class Performance Averages</h3>
              <ResponsiveContainer width="100%" height={160}>
                <LineChart data={classPerf}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="class" tick={{ fontSize: 12 }} />
                  <YAxis domain={[60, 100]} tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Line type="monotone" dataKey="avg" stroke="#1E88E5" strokeWidth={2} dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {/* STUDENTS */}
      {page === 'students' && (
        <div className="dash-page">
          <div className="page-header">
            <h1 className="page-title">🎓 Student Management</h1>
            <button className="btn-primary text-sm">+ Add Student</button>
          </div>
          <div className="flex gap-3 mb-4 flex-wrap">
            <select className="select w-36 text-sm"><option>All Levels</option><option>O'Level</option><option>A'Level</option><option>TVET</option></select>
            <select className="select w-32 text-sm"><option>All Classes</option><option>S5A</option><option>S5B</option><option>S6A</option></select>
            <div className="relative ml-auto"><span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">🔍</span><input className="pl-9 input w-56 text-sm" placeholder="Search students..." /></div>
          </div>
          <div className="card">
            <div className="table-wrapper">
              <table className="table">
                <thead><tr><th className="th">Student</th><th className="th">Class</th><th className="th">Level</th><th className="th">Gender</th><th className="th">Avg Score</th><th className="th">Status</th><th className="th">Actions</th></tr></thead>
                <tbody>
                  {students.map((s, i) => (
                    <tr key={i} className="tr-hover">
                      <td className="td">
                        <div className="flex items-center gap-2">
                          <div className="avatar h-8 w-8 text-xs">{s.name.split(' ').map(w=>w[0]).join('').slice(0,2)}</div>
                          <span className="font-medium text-sm">{s.name}</span>
                        </div>
                      </td>
                      <td className="td"><span className="badge-blue">{s.class}</span></td>
                      <td className="td text-sm">{s.level}</td>
                      <td className="td"><span className={`badge ${s.gender === 'F' ? 'badge-purple' : 'badge-blue'}`}>{s.gender}</span></td>
                      <td className="td font-bold text-primary-blue dark:text-light-blue">{s.avg}%</td>
                      <td className="td"><span className={`badge ${s.status === 'active' ? 'badge-green' : 'badge-red'}`}>{s.status}</span></td>
                      <td className="td">
                        <div className="flex gap-1.5">
                          <button className="btn-ghost text-xs py-1 px-2">View</button>
                          <button className="btn-ghost text-xs py-1 px-2">Edit</button>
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

      {/* TEACHERS */}
      {page === 'teachers' && (
        <div className="dash-page">
          <div className="page-header">
            <h1 className="page-title">👨🏫 Teacher Management</h1>
            <button className="btn-primary text-sm">+ Add Teacher</button>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
            {teachers.map((t, i) => (
              <div key={i} className="card-hover">
                <div className="flex items-center gap-3 mb-4">
                  <div className="avatar h-11 w-11 text-sm">{t.name.split(' ').map(w=>w[0]).join('').slice(0,2)}</div>
                  <div className="min-w-0">
                    <p className="font-semibold text-gray-800 dark:text-white text-sm truncate">{t.name}</p>
                    <p className="text-xs text-gray-400">{t.subject}</p>
                  </div>
                  <span className={`ml-auto badge flex-shrink-0 ${t.status === 'active' ? 'badge-green' : 'badge-red'}`}>{t.status}</span>
                </div>
                <div className="grid grid-cols-3 gap-2 text-center mb-3">
                  <div className="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-2"><p className="font-bold text-sm text-gray-800 dark:text-white">{t.classes}</p><p className="text-xs text-gray-400">Classes</p></div>
                  <div className="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-2"><p className="font-bold text-sm text-gray-800 dark:text-white">{t.students}</p><p className="text-xs text-gray-400">Students</p></div>
                  <div className="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-2"><p className="font-bold text-sm text-gray-800 dark:text-white">98%</p><p className="text-xs text-gray-400">Attend.</p></div>
                </div>
                <p className="text-xs text-gray-400 mb-3">Last active: {t.lastActive}</p>
                <div className="flex gap-2">
                  <button className="btn-ghost flex-1 text-xs py-2 justify-center">View</button>
                  <button className="btn-secondary flex-1 text-xs py-2 justify-center">Message</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* PARENTS */}
      {page === 'parents' && (
        <div className="dash-page">
          <div className="page-header"><h1 className="page-title">👨👩👧 Parent Management</h1><button className="btn-primary text-sm">+ Add Parent</button></div>
          <div className="card">
            <div className="table-wrapper">
              <table className="table">
                <thead><tr><th className="th">Parent Name</th><th className="th">Student</th><th className="th">Class</th><th className="th">Phone</th><th className="th">Last Login</th><th className="th">Actions</th></tr></thead>
                <tbody>
                  {['Marie Uwimana','Jean Habimana','Claire Mukamana','Pierre Nshimiyimana','Joséphine Ingabire'].map((p, i) => (
                    <tr key={i} className="tr-hover">
                      <td className="td font-medium text-sm">{p}</td>
                      <td className="td text-sm">{students[i]?.name || 'N/A'}</td>
                      <td className="td"><span className="badge-blue">{students[i]?.class || 'N/A'}</span></td>
                      <td className="td text-sm text-gray-400">+250 78{i}00 00{i}0</td>
                      <td className="td text-xs text-gray-400">{i === 0 ? 'Today' : i === 1 ? 'Yesterday' : `${i + 1} days ago`}</td>
                      <td className="td"><div className="flex gap-1.5"><button className="btn-ghost text-xs py-1 px-2">View</button><button className="btn-ghost text-xs py-1 px-2">Message</button></div></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* LIVE APPROVALS */}
      {page === 'approvals' && (
        <div className="dash-page">
          <div className="page-header"><h1 className="page-title">🎬 Live Class Approvals</h1><span className="badge-gold">4 Pending</span></div>
          <div className="space-y-4 max-w-2xl">
            {[
              { teacher: 'Mr. Nkurunziza', subject: 'Mathematics', class: 'S5A', date: 'Today 2PM', topic: 'Integration Techniques', status: 'pending' },
              { teacher: 'Mrs. Uwase', subject: 'Physics', class: 'S5B', date: 'Wed 10AM', topic: 'Wave Optics', status: 'pending' },
              { teacher: 'Mr. Habimana', subject: 'Chemistry', class: 'S6A', date: 'Thu 9AM', topic: 'Organic Chemistry', status: 'pending' },
              { teacher: 'Mrs. Mukamana', subject: 'Biology', class: 'S4B', date: 'Fri 11AM', topic: 'Cell Division', status: 'approved' },
            ].map((cl, i) => (
              <div key={i} className={`card border-l-4 ${cl.status === 'approved' ? 'border-l-green-500' : 'border-l-yellow-500'}`}>
                <div className="flex items-start justify-between flex-wrap gap-2 mb-2">
                  <div>
                    <p className="font-bold text-gray-800 dark:text-white">{cl.subject} — {cl.class}</p>
                    <p className="text-sm text-gray-500">👨🏫 {cl.teacher} • 📅 {cl.date}</p>
                  </div>
                  <span className={`badge ${cl.status === 'approved' ? 'badge-green' : 'badge-gold'}`}>{cl.status}</span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">Topic: {cl.topic}</p>
                {cl.status === 'pending' && (
                  <div className="flex gap-2">
                    <button className="btn-primary flex-1 justify-center text-sm py-2">✅ Approve</button>
                    <button className="btn-danger flex-1 justify-center text-sm py-2">❌ Reject</button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ANNOUNCEMENTS */}
      {page === 'announcements' && (
        <div className="dash-page">
          <div className="page-header"><h1 className="page-title">📢 Announcements</h1></div>
          <div className="grid lg:grid-cols-2 gap-6">
            <div className="card space-y-4">
              <h3 className="section-title">Create Announcement</h3>
              <div><label className="label">Title</label><input className="input" value={announcement.title} onChange={e => setAnnouncement(a => ({...a,title:e.target.value}))} placeholder="Announcement title" /></div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="label">Audience</label>
                  <select className="select" value={announcement.audience} onChange={e => setAnnouncement(a => ({...a,audience:e.target.value}))}>
                    <option value="all">All</option><option value="students">Students</option><option value="teachers">Teachers</option><option value="parents">Parents</option>
                  </select>
                </div>
                <div><label className="label">Priority</label>
                  <select className="select" value={announcement.priority} onChange={e => setAnnouncement(a => ({...a,priority:e.target.value}))}>
                    <option value="normal">Normal</option><option value="urgent">Urgent</option><option value="info">Info</option>
                  </select>
                </div>
              </div>
              <div><label className="label">Message</label><textarea className="textarea" rows={4} value={announcement.body} onChange={e => setAnnouncement(a => ({...a,body:e.target.value}))} placeholder="Write your announcement here..." /></div>
              <button className="btn-primary w-full justify-center py-3">📢 Publish Announcement</button>
            </div>

            <div>
              <h3 className="section-title">Recent Announcements</h3>
              <div className="space-y-3">
                {[
                  { title: 'End of Term Exams Schedule', audience: 'All', date: 'Jun 15', priority: 'urgent' },
                  { title: 'Term 3 Registration Open', audience: 'Students', date: 'Jun 12', priority: 'normal' },
                  { title: 'Staff Meeting — June 20', audience: 'Teachers', date: 'Jun 10', priority: 'normal' },
                  { title: 'School Fees Deadline Reminder', audience: 'Parents', date: 'Jun 8', priority: 'urgent' },
                ].map((a, i) => (
                  <div key={i} className="card p-4">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <p className="font-semibold text-gray-800 dark:text-white text-sm">{a.title}</p>
                      <span className={`badge flex-shrink-0 ${a.priority === 'urgent' ? 'badge-red' : 'badge-blue'}`}>{a.priority}</span>
                    </div>
                    <p className="text-xs text-gray-400">📅 {a.date} • 👥 {a.audience}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CERTIFICATES */}
      {page === 'certificates' && (
        <div className="dash-page">
          <div className="page-header"><h1 className="page-title">🏆 Certificate Management</h1><button className="btn-primary text-sm">+ Issue Certificate</button></div>
          <div className="grid grid-cols-3 gap-4 mb-6">
            {[{ l: 'Issued This Term', v: '128', i: '🏆', c: 'text-yellow-600' }, { l: 'Pending Requests', v: '12', i: '⏳', c: 'text-blue-600' }, { l: 'Rejected', v: '3', i: '❌', c: 'text-red-600' }].map(s => (
              <div key={s.l} className="card text-center"><span className="text-2xl">{s.i}</span><p className={`text-2xl font-black mt-2 ${s.c}`}>{s.v}</p><p className="text-xs text-gray-500 mt-1">{s.l}</p></div>
            ))}
          </div>
          <div className="card">
            <div className="table-wrapper">
              <table className="table">
                <thead><tr><th className="th">Student</th><th className="th">Class</th><th className="th">Certificate Type</th><th className="th">Requested By</th><th className="th">Date</th><th className="th">Status</th><th className="th">Actions</th></tr></thead>
                <tbody>
                  {students.slice(0,4).map((s, i) => (
                    <tr key={i} className="tr-hover">
                      <td className="td font-medium text-sm">{s.name}</td>
                      <td className="td"><span className="badge-blue">{s.class}</span></td>
                      <td className="td text-sm">Academic Excellence</td>
                      <td className="td text-sm">Class Teacher</td>
                      <td className="td text-xs text-gray-400">Jun {10+i}</td>
                      <td className="td"><span className={`badge ${i === 0 ? 'badge-green' : i < 3 ? 'badge-gold' : 'badge-red'}`}>{i === 0 ? 'Issued' : i < 3 ? 'Pending' : 'Rejected'}</span></td>
                      <td className="td"><div className="flex gap-1.5"><button className="btn-primary text-xs py-1 px-2">Issue</button><button className="btn-ghost text-xs py-1 px-2">View</button></div></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* REPORTS */}
      {page === 'reports' && (
        <div className="dash-page">
          <div className="page-header"><h1 className="page-title">📈 Reports Dashboard</h1>
            <div className="flex gap-2">
              <select className="select text-sm w-32"><option>This Term</option><option>Last Term</option><option>This Year</option></select>
              <button className="btn-secondary text-sm">📥 Export PDF</button>
            </div>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {[
              { l: 'Overall Pass Rate', v: '82%', i: '✅', c: 'text-green-600' },
              { l: 'Average Score', v: '78%', i: '📊', c: 'text-blue-600' },
              { l: 'Active Students', v: '448', i: '🎓', c: 'text-purple-600' },
              { l: 'Courses Completed', v: '67%', i: '📚', c: 'text-yellow-600' },
            ].map(s => (
              <div key={s.l} className="card text-center"><span className="text-2xl">{s.i}</span><p className={`text-2xl font-black mt-2 ${s.c}`}>{s.v}</p><p className="text-xs text-gray-500 mt-1">{s.l}</p></div>
            ))}
          </div>
          <div className="grid lg:grid-cols-2 gap-6">
            <div className="card">
              <h3 className="section-title">Class Performance</h3>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={classPerf}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="class" tick={{ fontSize: 12 }} />
                  <YAxis domain={[60, 100]} tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Bar dataKey="avg" fill="#0F4C81" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="card">
              <h3 className="section-title">Enrollment Growth</h3>
              <ResponsiveContainer width="100%" height={200}>
                <AreaChart data={enrollmentData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Area type="monotone" dataKey="students" stroke="#FFC107" fill="#FFC107" fillOpacity={0.15} strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {/* ACTIVITY MONITOR */}
      {page === 'activity' && (
        <div className="dash-page">
          <div className="page-header"><h1 className="page-title">👁 Activity Monitor</h1><span className="badge-green">● Live</span></div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
            {[
              { icon: '👥', label: 'Online Now', value: '127', desc: 'Students active', color: 'text-green-600' },
              { icon: '📹', label: 'Live Classes', value: '3', desc: 'Currently running', color: 'text-red-600' },
              { icon: '📝', label: 'Exams Running', value: '1', desc: '42 students taking', color: 'text-yellow-600' },
            ].map(s => (
              <div key={s.label} className="card">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{s.icon}</span>
                  <div><p className={`text-2xl font-black ${s.color}`}>{s.value}</p><p className="text-xs text-gray-500">{s.label}</p><p className="text-xs text-gray-400">{s.desc}</p></div>
                </div>
              </div>
            ))}
          </div>
          <div className="card">
            <h3 className="section-title">Recent Activity Log</h3>
            <div className="space-y-2">
              {[
                { user: 'Mr. Nkurunziza', action: 'Started live class: Mathematics S5A', time: '2 min ago', type: 'live' },
                { user: 'Amara Uwimana', action: 'Submitted Physics assignment', time: '5 min ago', type: 'submit' },
                { user: 'Mrs. Uwase', action: 'Uploaded new notes: Wave Optics PDF', time: '12 min ago', type: 'upload' },
                { user: 'Grace Mukamana', action: 'Completed Chemistry Quiz 3 — Score: 92%', time: '18 min ago', type: 'quiz' },
                { user: 'Eric Nshimiyimana', action: 'Logged in from mobile', time: '25 min ago', type: 'login' },
                { user: 'Mr. Habimana', action: 'Created new exam: Organic Chemistry', time: '30 min ago', type: 'exam' },
              ].map((a, i) => (
                <div key={i} className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
                  <div className={`h-8 w-8 rounded-lg flex items-center justify-center text-sm flex-shrink-0 ${a.type === 'live' ? 'bg-red-100 dark:bg-red-900/30' : a.type === 'submit' ? 'bg-blue-100 dark:bg-blue-900/30' : a.type === 'upload' ? 'bg-green-100 dark:bg-green-900/30' : 'bg-yellow-100 dark:bg-yellow-900/30'}`}>
                    {a.type === 'live' ? '📹' : a.type === 'submit' ? '📝' : a.type === 'upload' ? '⬆️' : a.type === 'quiz' ? '🧠' : a.type === 'login' ? '🔑' : '📋'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-800 dark:text-white truncate"><strong>{a.user}</strong> {a.action}</p>
                  </div>
                  <span className="text-xs text-gray-400 flex-shrink-0">{a.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* COURSES */}
      {page === 'courses' && (
        <div className="dash-page">
          <div className="page-header"><h1 className="page-title">📚 Course Management</h1><button className="btn-primary text-sm">+ Add Course</button></div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { title: "O'Level Mathematics", level: "O'Level", teacher: 'Mr. Nkurunziza', students: 180, lessons: 24, status: 'active' },
              { title: "A'Level Physics", level: "A'Level", teacher: 'Mrs. Uwase', students: 90, lessons: 18, status: 'active' },
              { title: "TVET ICT Essentials", level: 'TVET', teacher: 'Mr. Uwimana', students: 60, lessons: 20, status: 'active' },
              { title: "A'Level Chemistry", level: "A'Level", teacher: 'Mr. Habimana', students: 95, lessons: 16, status: 'active' },
              { title: "O'Level English", level: "O'Level", teacher: 'Mr. Bizimana', students: 170, lessons: 22, status: 'review' },
              { title: "TVET Electrical", level: 'TVET', teacher: 'Mr. Niyonkuru', students: 52, lessons: 18, status: 'active' },
            ].map((c, i) => (
              <div key={i} className="card-hover">
                <div className="flex items-start justify-between mb-2">
                  <span className={`badge ${c.level === "O'Level" ? 'badge-blue' : c.level === "A'Level" ? 'badge-purple' : 'badge-gold'}`}>{c.level}</span>
                  <span className={`badge ${c.status === 'active' ? 'badge-green' : 'badge-gold'}`}>{c.status}</span>
                </div>
                <h3 className="font-bold text-gray-800 dark:text-white mb-1">{c.title}</h3>
                <p className="text-xs text-gray-400 mb-3">👨🏫 {c.teacher}</p>
                <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400 pt-3 border-t border-gray-100 dark:border-border-dark">
                  <span>👥 {c.students}</span>
                  <span>📚 {c.lessons} lessons</span>
                  <button className="ml-auto btn-ghost text-xs py-1 px-2">Manage</button>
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
              { icon: '🎬', text: '4 live class requests pending your approval', time: '10 min ago', read: false },
              { icon: '🔄', text: 'Reassessment escalated: Patrick Nzeyimana — Mathematics', time: '1 hour ago', read: false },
              { icon: '🏆', text: '12 certificate requests awaiting approval', time: '2 hours ago', read: false },
              { icon: '📢', text: 'Your announcement was delivered to 452 students', time: 'Yesterday', read: false },
              { icon: '📊', text: 'Monthly school report is ready', time: '2 days ago', read: true },
            ].map((n, i) => (
              <div key={i} className={`card flex items-start gap-4 cursor-pointer hover:shadow-md transition-all ${!n.read ? 'border-l-4 border-l-primary-blue' : ''}`}>
                <span className="text-2xl">{n.icon}</span>
                <div className="flex-1">
                  <p className={`text-sm ${!n.read ? 'font-semibold text-gray-800 dark:text-white' : 'text-gray-600 dark:text-gray-400'}`}>{n.text}</p>
                  <p className="text-xs text-gray-400 mt-1">{n.time}</p>
                </div>
                {!n.read && <div className="h-2.5 w-2.5 rounded-full bg-primary-blue flex-shrink-0 mt-1" />}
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
              <h3 className="section-title">School Information</h3>
              <div><label className="label">School Name</label><input className="input" defaultValue="GS Kigali" /></div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="label">Province</label><select className="select"><option>Kigali City</option><option>Eastern</option><option>Northern</option><option>Southern</option><option>Western</option></select></div>
                <div><label className="label">School Code</label><input className="input" defaultValue="GSK-001" /></div>
              </div>
              <div><label className="label">Email</label><input className="input" defaultValue="info@gskigali.rw" /></div>
              <button className="btn-primary text-sm">Save Changes</button>
            </div>
            <div className="card space-y-3">
              <h3 className="section-title">Admin Profile</h3>
              <div><label className="label">Full Name</label><input className="input" defaultValue="Dr. Samuel Karenzi" /></div>
              <div><label className="label">Email</label><input className="input" defaultValue="s.karenzi@gskigali.rw" /></div>
              <button className="btn-primary text-sm">Update Profile</button>
            </div>
          </div>
        </div>
      )}
    </DashLayout>
  )
}
