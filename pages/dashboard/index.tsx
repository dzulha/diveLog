import { useEffect, useState } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/router'
import Link from 'next/link'
import axios from 'axios'
import {
  Calendar,
  BookOpen,
  Package,
  AlertCircle,
  Plus,
  TrendingUp,
} from 'lucide-react'
import Card, { CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import DiveCard from '@/components/dives/DiveCard'

export default function Dashboard() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [plannedDives, setPlannedDives] = useState<any[]>([])
  const [loggedDives, setLoggedDives] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/signin')
    }
  }, [status, router])

  useEffect(() => {
    if (status === 'authenticated') {
      fetchData()
    }
  }, [status])

  const fetchData = async () => {
    try {
      const [plannedRes, loggedRes] = await Promise.all([
        axios.get('/api/dives/planned'),
        axios.get('/api/dives/logged'),
      ])

      setPlannedDives(plannedRes.data.slice(0, 3))
      setLoggedDives(loggedRes.data.slice(0, 3))
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setIsLoading(false)
    }
  }

  if (status === 'loading' || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-ocean-500 mx-auto mb-4" />
          <p className="text-dark-text-secondary">Cargando...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-dark-text-primary mb-2">
          ¡Hola, {session?.user?.name || 'Buceador'}!
        </h1>
        <p className="text-dark-text-secondary">
          Gestiona tus buceos y mantén un registro completo de tus aventuras submarinas.
        </p>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <Link href="/dives/plan">
          <Card hover className="h-full">
            <CardContent className="flex items-center gap-4 py-6">
              <div className="p-3 bg-ocean-500/20 rounded-lg">
                <Calendar className="w-6 h-6 text-ocean-400" />
              </div>
              <div>
                <h3 className="font-semibold text-dark-text-primary">Planificar Buceo</h3>
                <p className="text-sm text-dark-text-secondary">Nueva inmersión</p>
              </div>
            </CardContent>
          </Card>
        </Link>

        <Link href="/dives/log">
          <Card hover className="h-full">
            <CardContent className="flex items-center gap-4 py-6">
              <div className="p-3 bg-green-500/20 rounded-lg">
                <BookOpen className="w-6 h-6 text-green-400" />
              </div>
              <div>
                <h3 className="font-semibold text-dark-text-primary">Registrar Buceo</h3>
                <p className="text-sm text-dark-text-secondary">Documentar inmersión</p>
              </div>
            </CardContent>
          </Card>
        </Link>

        <Link href="/equipment">
          <Card hover className="h-full">
            <CardContent className="flex items-center gap-4 py-6">
              <div className="p-3 bg-purple-500/20 rounded-lg">
                <Package className="w-6 h-6 text-purple-400" />
              </div>
              <div>
                <h3 className="font-semibold text-dark-text-primary">Mi Equipo</h3>
                <p className="text-sm text-dark-text-secondary">Gestionar inventario</p>
              </div>
            </CardContent>
          </Card>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Buceos Totales</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-8 h-8 text-ocean-400" />
              <span className="text-3xl font-bold text-dark-text-primary">
                {loggedDives.length}
              </span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Próximos Buceos</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <Calendar className="w-8 h-8 text-green-400" />
              <span className="text-3xl font-bold text-dark-text-primary">
                {plannedDives.length}
              </span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Alertas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <AlertCircle className="w-8 h-8 text-yellow-400" />
              <span className="text-3xl font-bold text-dark-text-primary">0</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Planned Dives */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-dark-text-primary">Próximos Buceos</h2>
          <Link href="/dives/plan">
            <Button variant="ghost" size="sm">
              <Plus className="w-4 h-4 mr-2" />
              Nuevo
            </Button>
          </Link>
        </div>

        {plannedDives.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {plannedDives.map((dive) => (
              <DiveCard
                key={dive.id}
                dive={dive}
                type="planned"
                onClick={() => router.push(`/dives/planned/${dive.id}`)}
              />
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="text-center py-12">
              <Calendar className="w-12 h-12 text-dark-text-muted mx-auto mb-4" />
              <p className="text-dark-text-secondary mb-4">
                No tienes buceos planificados todavía
              </p>
              <Link href="/dives/plan">
                <Button>Planificar Primer Buceo</Button>
              </Link>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Recent Logged Dives */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-dark-text-primary">Buceos Recientes</h2>
          <Link href="/dives/logged">
            <Button variant="ghost" size="sm">
              Ver Todos
            </Button>
          </Link>
        </div>

        {loggedDives.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {loggedDives.map((dive) => (
              <DiveCard
                key={dive.id}
                dive={dive}
                type="logged"
                onClick={() => router.push(`/dives/logged/${dive.id}`)}
              />
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="text-center py-12">
              <BookOpen className="w-12 h-12 text-dark-text-muted mx-auto mb-4" />
              <p className="text-dark-text-secondary mb-4">
                No has registrado buceos todavía
              </p>
              <Link href="/dives/log">
                <Button>Registrar Primer Buceo</Button>
              </Link>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
