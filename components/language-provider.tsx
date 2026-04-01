'use client'

import { createContext, useContext, useEffect, useMemo, useState } from 'react'

export type Locale = 'en' | 'fr'

type LanguageContextValue = {
  locale: Locale
  setLocale: (value: Locale) => void
  toggleLocale: () => void
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>('en')

  useEffect(() => {
    const saved = window.localStorage.getItem('portfolio-locale')
    if (saved === 'en' || saved === 'fr') {
      setLocaleState(saved)
      document.documentElement.lang = saved
    }
  }, [])

  const setLocale = (value: Locale) => {
    setLocaleState(value)
    window.localStorage.setItem('portfolio-locale', value)
    document.documentElement.lang = value
  }

  const toggleLocale = () => {
    setLocale(locale === 'en' ? 'fr' : 'en')
  }

  const value = useMemo(
    () => ({ locale, setLocale, toggleLocale }),
    [locale]
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)

  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }

  return context
}
