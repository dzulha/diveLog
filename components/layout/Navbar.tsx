import Link from 'next/link'
import { useSession, signOut } from 'next-auth/react'
import { Waves, LogOut, User, LayoutDashboard } from 'lucide-react'
import Button from '@/components/ui/Button'

export default function Navbar() {
  const { data: session } = useSession()

  return (
    <nav className="dark-surface border-b border-dark-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <Waves className="w-8 h-8 text-ocean-500 group-hover:text-ocean-400 transition-colors" />
            <span className="text-xl font-bold text-dark-text-primary">DiveLog</span>
          </Link>

          {/* Navigation */}
          <div className="flex items-center gap-4">
            {session ? (
              <>
                <Link
                  href="/dashboard"
                  className="flex items-center gap-2 text-dark-text-secondary hover:text-dark-text-primary transition-colors"
                >
                  <LayoutDashboard className="w-5 h-5" />
                  <span className="hidden sm:inline">Dashboard</span>
                </Link>
                <Link
                  href="/profile"
                  className="flex items-center gap-2 text-dark-text-secondary hover:text-dark-text-primary transition-colors"
                >
                  <User className="w-5 h-5" />
                  <span className="hidden sm:inline">{session.user?.name || 'Perfil'}</span>
                </Link>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => signOut({ callbackUrl: '/' })}
                  className="flex items-center gap-2"
                >
                  <LogOut className="w-4 h-4" />
                  <span className="hidden sm:inline">Salir</span>
                </Button>
              </>
            ) : (
              <>
                <Link href="/auth/signin">
                  <Button variant="ghost" size="sm">
                    Iniciar Sesión
                  </Button>
                </Link>
                <Link href="/auth/signup">
                  <Button variant="primary" size="sm">
                    Registrarse
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
