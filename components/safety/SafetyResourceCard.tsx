import { MapPin, Phone, Navigation } from 'lucide-react'
import Card, { CardContent, CardHeader, CardTitle } from '@/components/ui/Card'

interface SafetyResourceCardProps {
  resource: {
    type: string
    name: string
    address: string
    phone?: string
    emergencyPhone?: string
    distance?: number
    hours24_7: boolean
  }
}

export default function SafetyResourceCard({ resource }: SafetyResourceCardProps) {
  const getTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      hyperbaric_chamber: 'Cámara Hiperbárica',
      hospital: 'Hospital',
      dive_center: 'Centro de Buceo',
      coast_guard: 'Guardacostas',
    }
    return labels[type] || type
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle>{resource.name}</CardTitle>
            <p className="text-sm text-ocean-400 mt-1">{getTypeLabel(resource.type)}</p>
          </div>
          {resource.hours24_7 && (
            <span className="px-2 py-1 bg-green-900/30 text-green-400 text-xs rounded-full">
              24/7
            </span>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="flex items-start gap-2 text-sm">
            <MapPin className="w-4 h-4 text-dark-text-muted mt-0.5 flex-shrink-0" />
            <span>{resource.address}</span>
          </div>

          {(resource.phone || resource.emergencyPhone) && (
            <div className="flex items-center gap-2 text-sm">
              <Phone className="w-4 h-4 text-dark-text-muted" />
              <a
                href={`tel:${resource.emergencyPhone || resource.phone}`}
                className="text-ocean-400 hover:text-ocean-300"
              >
                {resource.emergencyPhone || resource.phone}
              </a>
            </div>
          )}

          {resource.distance && (
            <div className="flex items-center gap-2 text-sm text-dark-text-muted">
              <Navigation className="w-4 h-4" />
              <span>{resource.distance.toFixed(1)} km de distancia</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
