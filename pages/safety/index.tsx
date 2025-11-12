import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/router'
import axios from 'axios'
import { MapPin, AlertCircle } from 'lucide-react'
import Button from '@/components/ui/Button'
import Card, { CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import SafetyResourceCard from '@/components/safety/SafetyResourceCard'
import { popularDivingDestinations } from '@/lib/geolocation'

export default function SafetyResources() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [selectedDestination, setSelectedDestination] = useState('')
  const [resources, setResources] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/signin')
    }
  }, [status, router])

  const handleSearch = async () => {
    if (!selectedDestination) {
      alert('Por favor selecciona un destino')
      return
    }

    setIsLoading(true)

    const destination = popularDivingDestinations.find(
      (d) => d.name === selectedDestination
    )

    if (!destination) {
      alert('Destino no encontrado')
      setIsLoading(false)
      return
    }

    try {
      const response = await axios.post('/api/safety/nearby', {
        latitude: destination.latitude,
        longitude: destination.longitude,
        type: 'hyperbaric_chamber',
        limit: 10,
      })

      setResources(response.data.resources)
    } catch (error) {
      console.error('Error fetching safety resources:', error)
      alert('Error al buscar recursos de seguridad')
    } finally {
      setIsLoading(false)
    }
  }

  if (status === 'loading') {
    return <div className="min-h-screen flex items-center justify-center">Cargando...</div>
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-dark-text-primary mb-2">
          Recursos de Seguridad
        </h1>
        <p className="text-dark-text-secondary">
          Localiza cámaras hiperbáricas, hospitales y centros de buceo cercanos a tu destino
        </p>
      </div>

      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-ocean-400" />
            Buscar por Destino
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <select
              value={selectedDestination}
              onChange={(e) => setSelectedDestination(e.target.value)}
              className="flex-1 px-4 py-2 bg-dark-surface border border-dark-border rounded-lg text-dark-text-primary focus:outline-none focus:ring-2 focus:ring-ocean-500"
            >
              <option value="">Seleccionar destino...</option>
              {popularDivingDestinations.map((dest) => (
                <option key={dest.name} value={dest.name}>
                  {dest.name}
                </option>
              ))}
            </select>
            <Button onClick={handleSearch} isLoading={isLoading}>
              Buscar
            </Button>
          </div>
        </CardContent>
      </Card>

      {resources.length > 0 ? (
        <div>
          <div className="mb-4 p-4 bg-yellow-900/20 border border-yellow-500/30 rounded-lg flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-yellow-400 mt-0.5 flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-yellow-400 mb-1">Información Importante</h3>
              <p className="text-sm text-dark-text-secondary">
                Verifica siempre la disponibilidad y operación de estos recursos antes de tu buceo.
                Contacta directamente para confirmar horarios y servicios.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {resources.map((resource) => (
              <SafetyResourceCard key={resource.id} resource={resource} />
            ))}
          </div>
        </div>
      ) : (
        <Card>
          <CardContent className="text-center py-12">
            <MapPin className="w-12 h-12 text-dark-text-muted mx-auto mb-4" />
            <p className="text-dark-text-secondary">
              Selecciona un destino y haz clic en "Buscar" para ver recursos de seguridad cercanos
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
