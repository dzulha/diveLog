import { useState } from 'react'
import { useRouter } from 'next/router'
import Link from 'next/link'
import axios from 'axios'
import { Waves } from 'lucide-react'
import Input from '@/components/ui/Input'
import Select from '@/components/ui/Select'
import Button from '@/components/ui/Button'
import Card, { CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { certificationLevels } from '@/lib/utils'

export default function SignUp() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    name: '',
    certificationLevel: '',
    certificationNumber: '',
  })
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (formData.password !== formData.confirmPassword) {
      setError('Las contraseñas no coinciden')
      return
    }

    if (formData.password.length < 8) {
      setError('La contraseña debe tener al menos 8 caracteres')
      return
    }

    setIsLoading(true)

    try {
      await axios.post('/api/auth/signup', {
        email: formData.email,
        password: formData.password,
        name: formData.name,
        certificationLevel: formData.certificationLevel || undefined,
        certificationNumber: formData.certificationNumber || undefined,
      })

      router.push('/auth/signin?registered=true')
    } catch (err: any) {
      setError(err.response?.data?.message || 'Ocurrió un error al registrarse')
    } finally {
      setIsLoading(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Waves className="w-12 h-12 text-ocean-500 mx-auto mb-4" />
          <h1 className="text-3xl font-bold text-dark-text-primary">Crear Cuenta</h1>
          <p className="text-dark-text-secondary mt-2">
            Únete a la comunidad de DiveLog
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Registro</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="p-3 bg-red-900/30 border border-red-500 rounded-lg text-red-400 text-sm">
                  {error}
                </div>
              )}

              <Input
                label="Nombre Completo"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Juan Pérez"
                required
              />

              <Input
                label="Email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="tu@email.com"
                required
              />

              <Input
                label="Contraseña"
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                required
              />

              <Input
                label="Confirmar Contraseña"
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="••••••••"
                required
              />

              <Select
                label="Nivel de Certificación (Opcional)"
                name="certificationLevel"
                value={formData.certificationLevel}
                onChange={handleChange}
                options={[
                  { value: '', label: 'Seleccionar...' },
                  ...certificationLevels,
                ]}
              />

              <Input
                label="Número de Certificación (Opcional)"
                name="certificationNumber"
                value={formData.certificationNumber}
                onChange={handleChange}
                placeholder="Ej: 123456"
              />

              <Button
                type="submit"
                className="w-full"
                isLoading={isLoading}
              >
                Crear Cuenta
              </Button>

              <div className="text-center text-sm text-dark-text-secondary">
                ¿Ya tienes cuenta?{' '}
                <Link href="/auth/signin" className="text-ocean-400 hover:text-ocean-300">
                  Inicia sesión aquí
                </Link>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
