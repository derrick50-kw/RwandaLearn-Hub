import React, { useMemo, useState } from 'react'

type Toggle = boolean

interface SettingRow {
  category: string
  key: string
  label: string
  description: string
  kind: 'text' | 'select' | 'toggle' | 'number'
  value: string | number | Toggle
  options?: string[]
}

const defaultRows: SettingRow[] = [
  // General
  {
    category: 'General',
    key: 'systemName',
    label: 'System Name',
    description: 'Name of your platform.',
    kind: 'text',
    value: 'RwandaLearn Hub',
  },
  {
    category: 'General',
    key: 'schoolName',
    label: 'School Name',
    description: 'Name of school.',
    kind: 'text',
    value: 'GS Kigali',
  },
  {
    category: 'General',
    key: 'schoolAddress',
    label: 'School Address',
    description: 'School location.',
    kind: 'text',
    value: 'Kigali, Rwanda',
  },
  {
    category: 'General',
    key: 'schoolPhone',
    label: 'School Phone',
    description: 'School contact number.',
    kind: 'text',
    value: '+250 78 000 0000',
  },
  {
    category: 'General',
    key: 'schoolEmail',
    label: 'School Email',
    description: 'Official email.',
    kind: 'text',
    value: 'info@gskigali.rw',
  },
  {
    category: 'General',
    key: 'academicYear',
    label: 'Academic Year',
    description: 'Current academic year.',
    kind: 'text',
    value: '2025/2026',
  },
  {
    category: 'General',
    key: 'schoolMotto',
    label: 'School Motto',
    description: 'School slogan.',
    kind: 'text',
    value: 'Learn • Assess • Grow',
  },

  // Language
  {
    category: 'Language',
    key: 'defaultLanguage',
    label: 'Default Language',
    description: 'Choose the default language.',
    kind: 'select',
    value: 'English',
    options: ['English', 'Kinyarwanda', 'Français'],
  },
  {
    category: 'Language',
    key: 'multiLanguage',
    label: 'Enable Multi-Language',
    description: 'Turn multi-languages on/off.',
    kind: 'toggle',
    value: true,
  },

  // Appearance
  {
    category: 'Appearance',
    key: 'themeMode',
    label: 'Theme Mode',
    description: 'Light/Dark/System.',
    kind: 'select',
    value: 'System',
    options: ['Light', 'Dark', 'System'],
  },
  {
    category: 'Appearance',
    key: 'primaryColor',
    label: 'Primary Color',
    description: 'Main platform color.',
    kind: 'text',
    value: '#1E88E5',
  },
  {
    category: 'Appearance',
    key: 'secondaryColor',
    label: 'Secondary Color',
    description: 'Accent color.',
    kind: 'text',
    value: '#0F4C81',
  },

  // Authentication
  {
    category: 'Authentication',
    key: 'allowRegistration',
    label: 'Allow Registration',
    description: 'Enable/Disable self-registration.',
    kind: 'toggle',
    value: true,
  },
  {
    category: 'Authentication',
    key: 'emailVerification',
    label: 'Email Verification',
    description: 'Require email verification.',
    kind: 'toggle',
    value: true,
  },
  {
    category: 'Authentication',
    key: 'phoneVerification',
    label: 'Phone Verification',
    description: 'Require phone verification.',
    kind: 'toggle',
    value: false,
  },
  {
    category: 'Authentication',
    key: 'passwordLength',
    label: 'Password Length',
    description: 'Minimum password length.',
    kind: 'number',
    value: 8,
  },
  {
    category: 'Authentication',
    key: 'twoFactor',
    label: 'Two-Factor Authentication',
    description: 'Enable 2FA.',
    kind: 'toggle',
    value: false,
  },
  {
    category: 'Authentication',
    key: 'sessionTimeout',
    label: 'Session Timeout (minutes)',
    description: 'Auto logout time.',
    kind: 'number',
    value: 60,
  },

  // System
  {
    category: 'System',
    key: 'maintenanceMode',
    label: 'Maintenance Mode',
    description: 'Enable/Disable.',
    kind: 'toggle',
    value: false,
  },
  {
    category: 'System',
    key: 'systemVersion',
    label: 'System Version',
    description: 'Current version.',
    kind: 'text',
    value: '2.0.0',
  },
  {
    category: 'System',
    key: 'timeZone',
    label: 'Time Zone',
    description: 'Default time zone.',
    kind: 'text',
    value: 'Africa/Kigali',
  },
  {
    category: 'System',
    key: 'dateFormat',
    label: 'Date Format',
    description: 'Display format.',
    kind: 'select',
    value: 'DD/MM/YYYY',
    options: ['DD/MM/YYYY', 'MM/DD/YYYY', 'YYYY-MM-DD'],
  },
  {
    category: 'System',
    key: 'supportEmail',
    label: 'Contact Support Email',
    description: 'Support email address.',
    kind: 'text',
    value: 'support@gskigali.rw',
  },
]

export default function GlobalSettings() {
  const [rows, setRows] = useState<SettingRow[]>(defaultRows)
  const [activeCategory, setActiveCategory] = useState<string>('General')

  const categories = useMemo(() => {
    const set = new Set<string>()
    rows.forEach(r => set.add(r.category))
    return Array.from(set)
  }, [rows])

  const visibleRows = rows.filter(r => r.category === activeCategory)

  const setValue = (key: string, next: SettingRow['value']) => {
    setRows(prev => prev.map(r => (r.key === key ? { ...r, value: next } : r)))
  }

  const onSave = () => {
    // No backend wiring yet; this page is UI-only.
    // You can later POST these settings to your API.
    // eslint-disable-next-line no-console
    console.log('Global settings (draft):', rows)
    alert('Saved (demo UI only).')
  }

  return (
    <div className="min-h-screen px-4 py-8">
      <div className="max-w-5xl mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl sm:text-3xl font-black">Global Settings</h1>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 mt-1">
            System-wide configuration for RwandaLearn Hub.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-5">
          <aside className="lg:col-span-1">
            <div className="card p-3">
              <h3 className="font-bold text-sm mb-2">Categories</h3>
              <div className="space-y-1">
                {categories.map(c => (
                  <button
                    key={c}
                    onClick={() => setActiveCategory(c)}
                    className={
                      activeCategory === c
                        ? 'w-full text-left sidebar-item-active'
                        : 'w-full text-left sidebar-item'
                    }
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          <section className="lg:col-span-3">
            <div className="card p-5">
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div>
                  <h2 className="text-xl font-black">{activeCategory}</h2>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Configure {activeCategory.toLowerCase()} options.
                  </p>
                </div>
                <button onClick={onSave} className="btn-primary text-sm">Save</button>
              </div>

              <div className="mt-5 space-y-4">
                {visibleRows.map(r => (
                  <div key={r.key} className="space-y-2">
                    <div>
                      <label className="font-semibold text-sm">{r.label}</label>
                      <div className="text-xs text-gray-500 dark:text-gray-400">{r.description}</div>
                    </div>

                    {r.kind === 'toggle' && (
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={Boolean(r.value)}
                          onChange={e => setValue(r.key, e.target.checked)}
                        />
                        <span className="text-sm">{Boolean(r.value) ? 'Enabled' : 'Disabled'}</span>
                      </div>
                    )}

                    {r.kind === 'text' && (
                      <input
                        className="input w-full"
                        value={String(r.value)}
                        onChange={e => setValue(r.key, e.target.value)}
                      />
                    )}

                    {r.kind === 'number' && (
                      <input
                        className="input w-full"
                        type="number"
                        value={Number(r.value)}
                        onChange={e => setValue(r.key, Number(e.target.value))}
                      />
                    )}

                    {r.kind === 'select' && (
                      <select
                        className="select w-full"
                        value={String(r.value)}
                        onChange={e => setValue(r.key, e.target.value)}
                      >
                        {(r.options || []).map(opt => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

