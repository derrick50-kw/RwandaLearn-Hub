import { useEffect, useState } from 'react'


type DownloadLinks = {
  android?: string
  ios?: string
  windows?: string
  macos?: string
  linux?: string
}

export default function DownloadAppCard() {
  const [links, setLinks] = useState<DownloadLinks>({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch('/app-downloads.json')
        if (!res.ok) throw new Error('Failed to load app-downloads.json')
        const data = await res.json()
        setLinks(data?.links || {})
      } catch (e) {
        // If the JSON can't be loaded, we still render the card (with fallback buttons)
        setLinks({})
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const items: Array<{
    key: keyof DownloadLinks
    label: string
    emoji: string
    fallbackHref: string
  }> = [
    { key: 'android', label: 'Android', emoji: '🤖', fallbackHref: '#' },
    { key: 'ios', label: 'iOS', emoji: '🍎', fallbackHref: '#' },
    { key: 'windows', label: 'Windows', emoji: '🪟', fallbackHref: '#' },
    { key: 'macos', label: 'macOS', emoji: '🧩', fallbackHref: '#' },
    { key: 'linux', label: 'Linux', emoji: '🐧', fallbackHref: '#' },
  ]

  return (
    <section className="section bg-white dark:bg-card-dark" aria-label="Download app">
      <div className="container-main">
        <div className="text-center mb-10 animate-on-scroll visible">
          <span className="badge-gold text-sm px-4 py-1.5 mb-3 inline-block">Get the App</span>
          <h2 className="text-3xl sm:text-4xl font-black text-gray-800 dark:text-white mb-3">
            Download RwandaLearn Hub on any device
          </h2>
          <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto">
            Choose your operating system. If you don’t see a direct installer for your device, open the website and use “Add to Home Screen”.
          </p>
        </div>

        <div className="grid md:grid-cols-5 gap-4">
          {items.map((it) => {
            const href = (links[it.key] as string | undefined) || it.fallbackHref
            return (
              <a
                key={it.key}
                href={href}
                target={href && href !== '#' ? '_blank' : undefined}
                rel={href && href !== '#' ? 'noreferrer' : undefined}
                className="card-hover group p-5 rounded-2xl text-center flex flex-col items-center justify-center gap-3"
                style={{ animationDelay: '0s' }}
              >
                <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-primary-blue to-light-blue flex items-center justify-center text-3xl text-white shadow-lg">
                  {it.emoji}
                </div>
                <div className="font-bold text-gray-800 dark:text-white">{it.label}</div>
                <div className="text-xs text-gray-500 dark:text-gray-400">
                  {loading ? 'Loading…' : href && href !== '#' ? 'Download' : 'Coming soon'}
                </div>
              </a>
            )
          })}
        </div>

        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Tip: On iPhone/iPad and Android, you can install from the browser if your app store link is not available.
          </p>
        </div>
      </div>
    </section>
  )
}

