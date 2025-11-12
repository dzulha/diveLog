import Link from 'next/link'
import { Waves, Shield, Map, Cpu, CheckCircle, Anchor } from 'lucide-react'
import Button from '@/components/ui/Button'
import Card, { CardContent, CardHeader, CardTitle } from '@/components/ui/Card'

export default function Home() {
  const features = [
    {
      icon: <Map className="w-8 h-8 text-ocean-400" />,
      title: 'Planificación Inteligente',
      description: 'Planifica tus buceos con asistencia de IA que sugiere sitios, equipo necesario y mejores prácticas.',
    },
    {
      icon: <Shield className="w-8 h-8 text-ocean-400" />,
      title: 'Seguridad Prioritaria',
      description: 'Localiza cámaras hiperbáricas, hospitales y recursos de emergencia cerca de tu ubicación.',
    },
    {
      icon: <Cpu className="w-8 h-8 text-ocean-400" />,
      title: 'IA Personalizada',
      description: 'Recomendaciones contextualizadas según tu nivel, experiencia y tipo de buceo deseado.',
    },
    {
      icon: <CheckCircle className="w-8 h-8 text-ocean-400" />,
      title: 'Checklists Inteligentes',
      description: 'Genera automáticamente listas de verificación personalizadas para cada viaje de buceo.',
    },
    {
      icon: <Anchor className="w-8 h-8 text-ocean-400" />,
      title: 'Registro Completo',
      description: 'Documenta tus inmersiones con detalles exhaustivos: profundidad, duración, condiciones y más.',
    },
    {
      icon: <Waves className="w-8 h-8 text-ocean-400" />,
      title: 'Gestión de Equipo',
      description: 'Mantén un inventario de tu equipo, programa mantenimientos y verifica disponibilidad.',
    },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 ocean-gradient animate-gradient opacity-20" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
          <div className="text-center animate-fade-in">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-dark-text-primary mb-6">
              Planifica y Registra
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-ocean-400 to-ocean-600">
                Tus Buceos de Forma Segura
              </span>
            </h1>
            <p className="text-xl text-dark-text-secondary max-w-3xl mx-auto mb-12">
              Una plataforma integral con IA que te ayuda a planificar inmersiones de forma
              profesional, documentar tus experiencias y mantener la seguridad como prioridad.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/auth/signup">
                <Button size="lg" className="w-full sm:w-auto">
                  Comenzar Gratis
                </Button>
              </Link>
              <Link href="/auth/signin">
                <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                  Iniciar Sesión
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-dark-text-primary mb-4">
            Todo lo que Necesitas para Bucear con Confianza
          </h2>
          <p className="text-lg text-dark-text-secondary max-w-2xl mx-auto">
            Herramientas profesionales diseñadas específicamente para buceadores que valoran
            la seguridad y la documentación detallada.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <Card>
                <CardHeader>
                  <div className="mb-4">{feature.icon}</div>
                  <CardTitle>{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-dark-text-secondary">{feature.description}</p>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 ocean-gradient opacity-10" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="glass rounded-2xl p-12 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-dark-text-primary mb-6">
              ¿Listo para tu Próxima Aventura Submarina?
            </h2>
            <p className="text-lg text-dark-text-secondary mb-8 max-w-2xl mx-auto">
              Únete a miles de buceadores que confían en DiveLog para planificar y
              documentar sus inmersiones de forma segura y profesional.
            </p>
            <Link href="/auth/signup">
              <Button size="lg">
                Crear Cuenta Gratuita
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-dark-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <Waves className="w-6 h-6 text-ocean-500" />
              <span className="text-lg font-bold text-dark-text-primary">DiveLog</span>
            </div>
            <p className="text-dark-text-muted text-sm">
              © 2024 DiveLog. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
