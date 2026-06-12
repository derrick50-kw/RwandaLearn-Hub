import React, { createContext, useContext, useState, useEffect } from 'react'

type Lang = 'en' | 'rw' | 'fr'
type Theme = 'light' | 'dark'

export interface AuthUser {
  _id: string
  fullName: string
  email: string
  role: 'student' | 'teacher' | 'classTeacher' | 'admin' | 'parent'
  avatar: string | null
  school: string | null
  isEmailVerified: boolean
  lastLogin: string | null
}

interface AuthCtx {
  user: AuthUser | null
  accessToken: string | null
  isAuthenticated: boolean
  setAuth: (user: AuthUser, token: string) => void
  clearAuth: () => void
}

interface AppCtx extends AuthCtx {
  theme: Theme
  toggleTheme: () => void
  lang: Lang
  setLang: (l: Lang) => void
  t: (key: string) => string
}

const translations: Record<Lang, Record<string, string>> = {
  en: {
    home: 'Home', about: 'About', courses: 'Courses', features: 'Features',
    contact: 'Contact', login: 'Login', register: 'Register',
    hero_title: 'Learn, Assess & Grow with', hero_sub: 'RwandaLearn Hub',
    hero_desc: 'Modern e-learning for Rwanda secondary schools & TVET. Live classes, exams, certificates, and more.',
    get_started: 'Get Started Free', learn_more: 'Learn More',
    students: 'Students', teachers: 'Teachers', schools: 'Schools', courses_count: 'Courses',
    welcome_back: 'Welcome Back', sign_in: 'Sign In', create_account: 'Create Account',
    dashboard: 'Dashboard', subjects: 'Subjects', exams: 'Exams', results: 'Results',
    certificates: 'Certificates', notifications: 'Notifications', settings: 'Settings',
    live_class: 'Live Class', quiz: 'Quiz', chat: 'Chat', library: 'Library',
    upload: 'Upload', students_mgmt: 'Students', teachers_mgmt: 'Teachers',
    reports: 'Reports', attendance: 'Attendance', announcements: 'Announcements',
    performance: 'Performance', fees: 'School Fees', messages: 'Messages',
    logout: 'Logout', search: 'Search...', dark_mode: 'Dark Mode', light_mode: 'Light Mode',
    o_level: "O'Level", a_level: "A'Level", tvet: 'TVET',
    forgot_password: 'Forgot Password?', reset_password: 'Reset Password',
    verify_email: 'Verify Email', select_role: 'Select Your Role',
    profile: 'Profile', my_courses: 'My Courses', assignments: 'Assignments',
    schedule: 'Schedule', grades: 'Grades', analytics: 'Analytics',
    manage_courses: 'Manage Courses', create_quiz: 'Create Quiz', exam_management: 'Exam Management',
    student_submissions: 'Submissions', class_schedule: 'Class Schedule',
    discipline: 'Discipline', payment: 'Payment', school_fees: 'School Fees',
  },
  rw: {
    home: 'Ahabanza', about: 'Ibyerekeye', courses: 'Amasomo', features: 'Ibiranga',
    contact: 'Twandikire', login: 'Injira', register: 'Iyandikishe',
    hero_title: 'Iga, Suzuma no Gutera imbere na', hero_sub: 'RwandaLearn Hub',
    hero_desc: "Isoko ry'amashuli ya secondary n'amashuri ya TVET mu Rwanda.",
    get_started: 'Tangira Vuba', learn_more: 'Menya Byinshi',
    students: 'Abanyeshuri', teachers: 'Abarimu', schools: 'Amashuri', courses_count: 'Amasomo',
    welcome_back: 'Murakaza Neza', sign_in: 'Injira', create_account: 'Fungura Konti',
    dashboard: 'Ikibaho', subjects: 'Inzego', exams: 'Ibizamini', results: 'Ibisubizo',
    certificates: 'Impamyabumenyi', notifications: 'Amakuru', settings: 'Igenamiterere',
    live_class: 'Isomo Ryatanzwe', quiz: 'Ibibazo', chat: 'Ikiganiro', library: 'Ububiko',
    upload: 'Ohereza', students_mgmt: 'Abanyeshuri', teachers_mgmt: 'Abarimu',
    reports: 'Raporo', attendance: 'Umwirondoro', announcements: 'Amatangazo',
    performance: 'Imikoreshereze', fees: 'Amafaranga', messages: 'Ubutumwa',
    logout: 'Sohoka', search: 'Shakisha...', dark_mode: 'Umwicanyi', light_mode: 'Urumuri',
    o_level: "O'Level", a_level: "A'Level", tvet: 'TVET',
    forgot_password: 'Wibagiwe Ijambobanga?', reset_password: 'Hindura Ijambobanga',
    verify_email: 'Emeza Imeli', select_role: 'Hitamo Uruhare Rwawe',
    profile: 'Umwirondoro', my_courses: 'Amasomo Yange', assignments: "Akazi k'Ishuri",
    schedule: 'Gahunda', grades: 'Amanota', analytics: 'Isesengura',
    manage_courses: 'Gucunga Amasomo', create_quiz: 'Kora Ibibazo', exam_management: 'Gucunga Ibizamini',
    student_submissions: 'Ibigezweho', class_schedule: "Gahunda y'Isomo",
    discipline: 'Imyitwarire', payment: 'Kwishyura', school_fees: "Amafaranga y'Ishuri",
  },
  fr: {
    home: 'Accueil', about: 'À Propos', courses: 'Cours', features: 'Fonctionnalités',
    contact: 'Contact', login: 'Connexion', register: "S'inscrire",
    hero_title: 'Apprenez, Évaluez et Progressez avec', hero_sub: 'RwandaLearn Hub',
    hero_desc: 'Plateforme e-learning moderne pour les écoles secondaires et TVET du Rwanda.',
    get_started: 'Commencer Gratuitement', learn_more: 'En Savoir Plus',
    students: 'Étudiants', teachers: 'Enseignants', schools: 'Écoles', courses_count: 'Cours',
    welcome_back: 'Bon Retour', sign_in: 'Se Connecter', create_account: 'Créer un Compte',
    dashboard: 'Tableau de Bord', subjects: 'Matières', exams: 'Examens', results: 'Résultats',
    certificates: 'Certificats', notifications: 'Notifications', settings: 'Paramètres',
    live_class: 'Cours en Direct', quiz: 'Quiz', chat: 'Discussion', library: 'Bibliothèque',
    upload: 'Téléverser', students_mgmt: 'Étudiants', teachers_mgmt: 'Enseignants',
    reports: 'Rapports', attendance: 'Présence', announcements: 'Annonces',
    performance: 'Performance', fees: 'Frais Scolaires', messages: 'Messages',
    logout: 'Déconnexion', search: 'Rechercher...', dark_mode: 'Mode Sombre', light_mode: 'Mode Clair',
    o_level: "O'Level", a_level: "A'Level", tvet: 'TVET',
    forgot_password: 'Mot de Passe Oublié?', reset_password: 'Réinitialiser',
    verify_email: "Vérifier l'Email", select_role: 'Sélectionner Votre Rôle',
    profile: 'Profil', my_courses: 'Mes Cours', assignments: 'Devoirs',
    schedule: 'Emploi du Temps', grades: 'Notes', analytics: 'Analytique',
    manage_courses: 'Gérer les Cours', create_quiz: 'Créer un Quiz', exam_management: 'Gestion des Examens',
    student_submissions: 'Soumissions', class_schedule: 'Planning de Classe',
    discipline: 'Discipline', payment: 'Paiement', school_fees: 'Frais Scolaires',
  },
}

const Ctx = createContext<AppCtx>({} as AppCtx)

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => (localStorage.getItem('theme') as Theme) || 'light')
  const [lang, setLang] = useState<Lang>(() => (localStorage.getItem('lang') as Lang) || 'en')
  const [user, setUser] = useState<AuthUser | null>(() => {
    try { return JSON.parse(localStorage.getItem('rl_user') || 'null') } catch { return null }
  })
  const [accessToken, setAccessToken] = useState<string | null>(() => localStorage.getItem('rl_token'))

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    localStorage.setItem('theme', theme)
  }, [theme])

  useEffect(() => { localStorage.setItem('lang', lang) }, [lang])

  const toggleTheme = () => setTheme(t => t === 'light' ? 'dark' : 'light')
  const t = (key: string) => translations[lang][key] || translations['en'][key] || key

  const setAuth = (u: AuthUser, token: string) => {
    setUser(u)
    setAccessToken(token)
    localStorage.setItem('rl_user', JSON.stringify(u))
    localStorage.setItem('rl_token', token)
  }

  const clearAuth = () => {
    setUser(null)
    setAccessToken(null)
    localStorage.removeItem('rl_user')
    localStorage.removeItem('rl_token')
  }

  return (
    <Ctx.Provider value={{
      theme, toggleTheme, lang, setLang, t,
      user, accessToken, isAuthenticated: !!user && !!accessToken,
      setAuth, clearAuth,
    }}>
      {children}
    </Ctx.Provider>
  )
}

export const useApp = () => useContext(Ctx)
