'use client'
// ── providers.js ──────────────────────────────────────────────────────────────
// Wraps client-side context providers so layout.js stays a Server Component.
// Usage in layout.js:  import Providers from './providers'
//                      <Providers>{children}</Providers>
// ─────────────────────────────────────────────────────────────────────────────
import { LanguageProvider } from './context/LanguageContext'

export default function Providers({ children }) {
  return <LanguageProvider>{children}</LanguageProvider>
}
