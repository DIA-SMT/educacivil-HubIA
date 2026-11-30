import type { Metadata } from 'next'
import { Atkinson_Hyperlegible_Next, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { AuthRedirectHandler } from '@/components/auth/AuthRedirectHandler'
import { ThemeProvider } from '@/components/theme-provider'
import './globals.css'

// Atkinson Hyperlegible: diseñada para que se lea bien a cualquier edad y con baja visión.
const atkinson = Atkinson_Hyperlegible_Next({
  subsets: ['latin'],
  variable: '--font-atkinson',
  display: 'swap',
})
const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
})

export const metadata: Metadata = {
  title: 'Hub IA — Municipalidad de San Miguel de Tucumán',
  description:
    'Cursos gratuitos con certificado y asistentes de inteligencia artificial para vecinas y vecinos de San Miguel de Tucumán. Una iniciativa de la Dirección de Inteligencia Artificial.',
  icons: {
    icon: '/logoMuni-sm.png',
  },
}

export const viewport = {
  themeColor: '#0a0f1e',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                var hash = window.location.hash;
                var path = window.location.pathname;
                if (hash && (hash.includes('type=recovery') || hash.includes('access_token=')) && path !== '/auth/reset-password') {
                  // Prevenir parpadeo de la página principal redirigiendo inmediatamente
                  window.location.replace('/auth/reset-password' + hash);
                }
              })();
            `,
          }}
        />
      </head>
      <body className={`${atkinson.variable} ${geistMono.variable} font-sans antialiased bg-background text-foreground`}>
        {/* Oscuro por defecto (la identidad de Hub IA); el modo claro se elige con el botón del navbar y se recuerda. */}
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} storageKey="hubia-tema" disableTransitionOnChange>
          <AuthRedirectHandler />
          {children}
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
