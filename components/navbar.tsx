'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { Menu, X, BookOpen } from 'lucide-react'
import { cn } from '@/lib/utils'
import { UserAuthButton } from '@/components/auth/UserAuthButton'
import { ThemeToggle } from '@/components/theme-toggle'

const navLinks = [
  { href: '/courses', label: 'Cursos' },
  { href: '/ai-guides', label: 'Asistentes ciudadanIA' },
]

export function Navbar() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-strong border-b border-border">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5" aria-label="Hub IA, inicio">
          <Image src="/logoMuni-sm.png" alt="" width={32} height={32} className="h-8 w-8" priority />
          <span className="flex flex-col leading-none">
            <span className="text-lg font-bold tracking-tight text-foreground">Hub IA</span>
            <span className="hidden text-[11px] text-muted-foreground lg:block mt-1">Municipalidad de San Miguel de Tucumán</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200',
                pathname === link.href
                  ? 'text-primary bg-primary/10'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted'
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Desktop right side: tema + usuario */}
        <div className="hidden md:flex items-center gap-2">
          <ThemeToggle />
          <UserAuthButton />
        </div>

        {/* Mobile: tema + menú */}
        <div className="md:hidden flex items-center gap-1">
          <ThemeToggle />
          <button
            className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
          >
            {menuOpen ? <X className="w-5 h-5" suppressHydrationWarning /> : <Menu className="w-5 h-5" suppressHydrationWarning />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden glass-strong border-t border-border px-4 pb-4 pt-2 flex flex-col gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={cn(
                'px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200',
                pathname === link.href
                  ? 'text-primary bg-primary/10'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted'
              )}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/courses"
            onClick={() => setMenuOpen(false)}
            className="mt-2 flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-medium bg-primary text-primary-foreground"
          >
            <BookOpen className="w-4 h-4" />
            Explorar cursos
          </Link>
          <div className="mt-2 border-t border-border pt-3">
            <UserAuthButton />
          </div>
        </div>
      )}
    </header>
  )
}
