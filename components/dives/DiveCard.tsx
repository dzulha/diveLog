import { Calendar, MapPin, Gauge, Clock } from 'lucide-react'
import Card, { CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { formatDate, formatDepth } from '@/lib/utils'

interface DiveCardProps {
  dive: {
    id: string
    title: string
    destination: string
    diveSite?: string
    plannedDate?: Date | string | null
    diveDate?: Date | string
    maxDepth?: number | null
    plannedDuration?: number | null
    bottomTime?: number
    diveType: string
  }
  type: 'planned' | 'logged'
  onClick?: () => void
}

export default function DiveCard({ dive, type, onClick }: DiveCardProps) {
  const date = type === 'planned' ? dive.plannedDate : dive.diveDate
  const duration = type === 'planned' ? dive.plannedDuration : dive.bottomTime

  return (
    <Card hover onClick={onClick}>
      <CardHeader>
        <CardTitle>{dive.title}</CardTitle>
        <p className="text-sm text-ocean-400 mt-1">{dive.diveType}</p>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm">
            <MapPin className="w-4 h-4 text-dark-text-muted" />
            <span>
              {dive.destination}
              {dive.diveSite && ` - ${dive.diveSite}`}
            </span>
          </div>

          {date && (
            <div className="flex items-center gap-2 text-sm">
              <Calendar className="w-4 h-4 text-dark-text-muted" />
              <span>{formatDate(date)}</span>
            </div>
          )}

          <div className="flex items-center gap-4 text-sm">
            {dive.maxDepth && (
              <div className="flex items-center gap-2">
                <Gauge className="w-4 h-4 text-dark-text-muted" />
                <span>{formatDepth(dive.maxDepth)}</span>
              </div>
            )}

            {duration && (
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-dark-text-muted" />
                <span>{duration} min</span>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
