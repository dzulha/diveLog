import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/router'
import axios from 'axios'
import { Save } from 'lucide-react'
import Input from '@/components/ui/Input'
import Select from '@/components/ui/Select'
import Textarea from '@/components/ui/Textarea'
import Button from '@/components/ui/Button'
import Card, { CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { diveTypes } from '@/lib/utils'

export default function LogDive() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)

  const [formData, setFormData] = useState({
    title: '',
    destination: '',
    diveSite: '',
    diveDate: '',
    diveType: 'recreational',
    maxDepth: '',
    avgDepth: '',
    bottomTime: '',
    waterTemp: '',
    visibility: '',
    current: 'none',
    waveCondition: 'calm',
    gasType: 'Air',
    tankPressureStart: '',
    tankPressureEnd: '',
    marineLifeSeen: '',
    observations: '',
    rating: '5',
    buddyName: '',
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      await axios.post('/api/dives/logged', {
        ...formData,
        maxDepth: parseFloat(formData.maxDepth),
        avgDepth: formData.avgDepth ? parseFloat(formData.avgDepth) : null,
        bottomTime: parseInt(formData.bottomTime),
        waterTemp: formData.waterTemp ? parseFloat(formData.waterTemp) : null,
        visibility: formData.visibility ? parseFloat(formData.visibility) : null,
        tankPressureStart: formData.tankPressureStart ? parseInt(formData.tankPressureStart) : null,
        tankPressureEnd: formData.tankPressureEnd ? parseInt(formData.tankPressureEnd) : null,
        rating: parseInt(formData.rating),
      })

      router.push('/dashboard')
    } catch (error) {
      console.error('Error logging dive:', error)
      alert('Error al registrar buceo')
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
          Registrar Buceo Completado
        </h1>
        <p className="text-dark-text-secondary">
          Documenta los detalles de tu inmersión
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
              placeholder="Ej: Buceo en Paradise Reef"
              required
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Destino"
                name="destination"
                value={formData.destination}
                onChange={handleChange}
                placeholder="Cozumel, México"
                required
              />

              <Input
                label="Sitio de Buceo"
                name="diveSite"
                value={formData.diveSite}
                onChange={handleChange}
                placeholder="Paradise Reef"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Fecha del Buceo"
                type="date"
                name="diveDate"
                value={formData.diveDate}
                onChange={handleChange}
                required
              />

              <Select
                label="Tipo de Buceo"
                name="diveType"
                value={formData.diveType}
                onChange={handleChange}
                options={diveTypes}
                required
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Parámetros del Buceo</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Input
                label="Profundidad Máxima (m)"
                type="number"
                name="maxDepth"
                value={formData.maxDepth}
                onChange={handleChange}
                placeholder="18.5"
                step="0.1"
                required
              />

              <Input
                label="Profundidad Promedio (m)"
                type="number"
                name="avgDepth"
                value={formData.avgDepth}
                onChange={handleChange}
                placeholder="12.0"
                step="0.1"
              />

              <Input
                label="Tiempo de Fondo (min)"
                type="number"
                name="bottomTime"
                value={formData.bottomTime}
                onChange={handleChange}
                placeholder="45"
                required
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Condiciones Ambientales</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Temperatura del Agua (°C)"
                type="number"
                name="waterTemp"
                value={formData.waterTemp}
                onChange={handleChange}
                placeholder="27"
                step="0.1"
              />

              <Input
                label="Visibilidad (m)"
                type="number"
                name="visibility"
                value={formData.visibility}
                onChange={handleChange}
                placeholder="30"
                step="0.1"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Select
                label="Corriente"
                name="current"
                value={formData.current}
                onChange={handleChange}
                options={[
                  { value: 'none', label: 'Sin corriente' },
                  { value: 'mild', label: 'Leve' },
                  { value: 'moderate', label: 'Moderada' },
                  { value: 'strong', label: 'Fuerte' },
                ]}
              />

              <Select
                label="Condición de Olas"
                name="waveCondition"
                value={formData.waveCondition}
                onChange={handleChange}
                options={[
                  { value: 'calm', label: 'Calmado' },
                  { value: 'choppy', label: 'Picado' },
                  { value: 'rough', label: 'Agitado' },
                ]}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Gas y Equipo</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Select
                label="Tipo de Gas"
                name="gasType"
                value={formData.gasType}
                onChange={handleChange}
                options={[
                  { value: 'Air', label: 'Aire' },
                  { value: 'Nitrox', label: 'Nitrox' },
                  { value: 'Trimix', label: 'Trimix' },
                ]}
              />

              <Input
                label="Presión Inicial (bar)"
                type="number"
                name="tankPressureStart"
                value={formData.tankPressureStart}
                onChange={handleChange}
                placeholder="200"
              />

              <Input
                label="Presión Final (bar)"
                type="number"
                name="tankPressureEnd"
                value={formData.tankPressureEnd}
                onChange={handleChange}
                placeholder="50"
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Observaciones</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Textarea
              label="Vida Marina Vista"
              name="marineLifeSeen"
              value={formData.marineLifeSeen}
              onChange={handleChange}
              placeholder="Tortugas, rayas águila, peces loro, cardúmenes de pargos..."
              rows={3}
            />

            <Textarea
              label="Observaciones Generales"
              name="observations"
              value={formData.observations}
              onChange={handleChange}
              placeholder="Excelente buceo, buena visibilidad, corriente moderada..."
              rows={4}
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Nombre del Compañero"
                name="buddyName"
                value={formData.buddyName}
                onChange={handleChange}
                placeholder="Juan Pérez"
              />

              <Select
                label="Calificación"
                name="rating"
                value={formData.rating}
                onChange={handleChange}
                options={[
                  { value: '5', label: '⭐⭐⭐⭐⭐ Excelente' },
                  { value: '4', label: '⭐⭐⭐⭐ Muy Bueno' },
                  { value: '3', label: '⭐⭐⭐ Bueno' },
                  { value: '2', label: '⭐⭐ Regular' },
                  { value: '1', label: '⭐ Malo' },
                ]}
              />
            </div>
          </CardContent>
        </Card>

        <div className="flex gap-4">
          <Button type="submit" isLoading={isLoading} className="flex-1">
            <Save className="w-4 h-4 mr-2" />
            Guardar Buceo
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
