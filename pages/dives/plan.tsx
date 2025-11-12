import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/router'
import axios from 'axios'
import { Sparkles, MapPin, Save } from 'lucide-react'
import Input from '@/components/ui/Input'
import Select from '@/components/ui/Select'
import Textarea from '@/components/ui/Textarea'
import Button from '@/components/ui/Button'
import Card, { CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { diveTypes, popularDivingDestinations } from '@/lib/utils'

export default function PlanDive() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [aiLoading, setAiLoading] = useState(false)
  const [aiRecommendations, setAiRecommendations] = useState<any>(null)

  const [formData, setFormData] = useState({
    title: '',
    destination: '',
    diveSite: '',
    plannedDate: '',
    diveType: 'recreational',
    maxDepth: '',
    plannedDuration: '',
    notes: '',
  })

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/signin')
    }
  }, [status, router])

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleGetAIRecommendations = async () => {
    if (!formData.destination || !formData.diveType) {
      alert('Por favor selecciona destino y tipo de buceo primero')
      return
    }

    setAiLoading(true)
    try {
      const response = await axios.post('/api/ai/recommendations', {
        destination: formData.destination,
        diveType: formData.diveType,
        type: 'dive-sites',
      })

      setAiRecommendations(response.data.recommendations)
    } catch (error) {
      console.error('Error getting AI recommendations:', error)
      alert('Error al obtener recomendaciones de IA')
    } finally {
      setAiLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const response = await axios.post('/api/dives/planned', {
        ...formData,
        maxDepth: formData.maxDepth ? parseFloat(formData.maxDepth) : null,
        plannedDuration: formData.plannedDuration ? parseInt(formData.plannedDuration) : null,
        aiRecommendations,
      })

      router.push(`/dives/planned/${response.data.id}`)
    } catch (error) {
      console.error('Error creating planned dive:', error)
      alert('Error al crear buceo planificado')
    } finally {
      setIsLoading(false)
    }
  }

  if (status === 'loading') {
    return <div className="min-h-screen flex items-center justify-center">Cargando...</div>
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-dark-text-primary mb-2">
          Planificar Nuevo Buceo
        </h1>
        <p className="text-dark-text-secondary">
          Crea un plan detallado para tu próxima inmersión con asistencia de IA
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Información Básica</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input
              label="Título del Buceo"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Ej: Exploración de arrecife en Cozumel"
              required
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-dark-text-primary mb-2">
                  Destino
                </label>
                <select
                  name="destination"
                  value={formData.destination}
                  onChange={handleChange}
                  className="w-full px-4 py-2 bg-dark-surface border border-dark-border rounded-lg text-dark-text-primary focus:outline-none focus:ring-2 focus:ring-ocean-500"
                  required
                >
                  <option value="">Seleccionar destino...</option>
                  {popularDivingDestinations.map((dest) => (
                    <option key={dest.name} value={dest.name}>
                      {dest.name}
                    </option>
                  ))}
                </select>
              </div>

              <Select
                label="Tipo de Buceo"
                name="diveType"
                value={formData.diveType}
                onChange={handleChange}
                options={diveTypes}
                required
              />
            </div>

            <Input
              label="Sitio de Buceo (Opcional)"
              name="diveSite"
              value={formData.diveSite}
              onChange={handleChange}
              placeholder="Ej: Paradise Reef"
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Input
                label="Fecha Planificada"
                type="date"
                name="plannedDate"
                value={formData.plannedDate}
                onChange={handleChange}
              />

              <Input
                label="Profundidad Máxima (m)"
                type="number"
                name="maxDepth"
                value={formData.maxDepth}
                onChange={handleChange}
                placeholder="18"
                step="0.1"
              />

              <Input
                label="Duración (min)"
                type="number"
                name="plannedDuration"
                value={formData.plannedDuration}
                onChange={handleChange}
                placeholder="45"
              />
            </div>

            <Textarea
              label="Notas"
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              placeholder="Cualquier detalle adicional sobre el buceo planificado..."
              rows={4}
            />
          </CardContent>
        </Card>

        {/* AI Recommendations */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-ocean-400" />
                Recomendaciones de IA
              </CardTitle>
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={handleGetAIRecommendations}
                isLoading={aiLoading}
                disabled={!formData.destination || !formData.diveType}
              >
                Obtener Recomendaciones
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            {aiRecommendations ? (
              <div className="space-y-4">
                {aiRecommendations.map((rec: any, index: number) => (
                  <div
                    key={index}
                    className="p-4 bg-dark-surface rounded-lg border border-dark-border"
                  >
                    <div className="flex items-start gap-2 mb-2">
                      <MapPin className="w-4 h-4 text-ocean-400 mt-1 flex-shrink-0" />
                      <div>
                        <h4 className="font-semibold text-dark-text-primary">{rec.name}</h4>
                        <p className="text-sm text-dark-text-secondary mt-1">{rec.description}</p>
                        <div className="flex flex-wrap gap-2 mt-2">
                          <span className="text-xs px-2 py-1 bg-ocean-500/20 text-ocean-400 rounded">
                            {rec.difficulty}
                          </span>
                          <span className="text-xs px-2 py-1 bg-ocean-500/20 text-ocean-400 rounded">
                            Máx: {rec.maxDepth}m
                          </span>
                          <span className="text-xs px-2 py-1 bg-ocean-500/20 text-ocean-400 rounded">
                            {rec.bestSeason}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-dark-text-muted text-center py-8">
                Selecciona un destino y tipo de buceo, luego haz clic en "Obtener Recomendaciones"
                para ver sugerencias personalizadas de IA
              </p>
            )}
          </CardContent>
        </Card>

        <div className="flex gap-4">
          <Button type="submit" isLoading={isLoading} className="flex-1">
            <Save className="w-4 h-4 mr-2" />
            Guardar Plan de Buceo
          </Button>
          <Button
            type="button"
            variant="secondary"
            onClick={() => router.push('/dashboard')}
          >
            Cancelar
          </Button>
        </div>
      </form>
    </div>
  )
}
