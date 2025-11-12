# DiveLog - Plataforma de Planificación y Registro de Buceo

Una aplicación web completa desarrollada con Next.js para planificar, documentar y gestionar inmersiones de buceo con asistencia de inteligencia artificial.

## 🌊 Características Principales

### 1. **Landing Page**
- Página de bienvenida atractiva con diseño dark mode
- Descripción de características principales
- Llamadas a la acción para registro/login

### 2. **Sistema de Autenticación**
- Registro de usuarios con información de certificación
- Inicio de sesión seguro con NextAuth.js
- Protección de rutas autenticadas

### 3. **Dashboard Principal**
- Interfaz minimalista con dark mode
- Resumen de buceos planificados y registrados
- Acceso rápido a todas las funcionalidades
- Estadísticas de buceo

### 4. **Planificación de Buceo**
- Selección de destino y tipo de buceo
- Definición de parámetros (profundidad, duración)
- Recomendaciones de IA para sitios de buceo
- Gestión de equipo necesario
- Generación de checklists inteligentes

### 5. **Registro de Buceos**
- Documentación completa de inmersiones
- Parámetros detallados: profundidad, duración, temperatura
- Condiciones ambientales (visibilidad, corriente, olas)
- Observaciones de vida marina
- Sistema de calificación

### 6. **Recursos de Seguridad**
- Localización de cámaras hiperbáricas cercanas
- Búsqueda de hospitales y centros médicos
- Gestión de contactos de emergencia
- Geolocalización en tiempo real

### 7. **Integración de IA**
- Recomendaciones de sitios de buceo personalizadas
- Sugerencias de equipo necesario
- Generación automática de checklists
- Análisis de condiciones y riesgos

## 🛠️ Tecnologías Utilizadas

### Frontend
- **Next.js 14**: Framework React con SSR
- **TypeScript**: Tipado estático
- **Tailwind CSS**: Estilos utilitarios con tema dark personalizado
- **React Hook Form**: Gestión de formularios
- **Axios**: Cliente HTTP
- **Lucide React**: Iconos modernos

### Backend
- **Next.js API Routes**: Endpoints RESTful
- **NextAuth.js**: Autenticación y sesiones
- **Prisma ORM**: ORM para base de datos
- **PostgreSQL**: Base de datos relacional
- **bcryptjs**: Hash de contraseñas

### Servicios Externos
- **OpenAI API**: Recomendaciones de IA
- **Google Maps API**: Geolocalización y mapas
- **Leaflet**: Mapas interactivos

## 📁 Estructura del Proyecto

```
diveLog/
├── app/
│   └── globals.css          # Estilos globales con Tailwind
├── components/
│   ├── ui/                  # Componentes reutilizables
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Card.tsx
│   │   ├── Select.tsx
│   │   └── Textarea.tsx
│   ├── layout/              # Componentes de layout
│   │   ├── Navbar.tsx
│   │   └── Layout.tsx
│   ├── dives/               # Componentes de buceo
│   │   └── DiveCard.tsx
│   └── safety/              # Componentes de seguridad
│       └── SafetyResourceCard.tsx
├── lib/
│   ├── auth.ts             # Configuración de autenticación
│   ├── prisma.ts           # Cliente de Prisma
│   ├── utils.ts            # Utilidades generales
│   ├── openai.ts           # Integración con OpenAI
│   └── geolocation.ts      # Funciones de geolocalización
├── pages/
│   ├── api/                # API Routes
│   │   ├── auth/
│   │   │   ├── [...nextauth].ts
│   │   │   └── signup.ts
│   │   ├── dives/
│   │   │   ├── planned/
│   │   │   └── logged/
│   │   ├── ai/
│   │   │   ├── recommendations.ts
│   │   │   └── checklist.ts
│   │   ├── equipment/
│   │   ├── emergency-contacts/
│   │   └── safety/
│   ├── auth/
│   │   ├── signin.tsx
│   │   └── signup.tsx
│   ├── dashboard/
│   │   └── index.tsx
│   ├── dives/
│   │   ├── plan.tsx
│   │   └── log.tsx
│   ├── safety/
│   │   └── index.tsx
│   ├── _app.tsx
│   └── index.tsx           # Landing page
├── prisma/
│   └── schema.prisma       # Schema de base de datos
├── types/
│   └── next-auth.d.ts      # Tipos de TypeScript
├── .env.example            # Variables de entorno ejemplo
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── next.config.js
```

## 🚀 Instalación y Configuración

### Prerrequisitos
- Node.js 18+
- PostgreSQL 14+
- npm o yarn

### 1. Clonar el repositorio
```bash
git clone <repository-url>
cd diveLog
```

### 2. Instalar dependencias
```bash
npm install
```

### 3. Configurar variables de entorno
Crea un archivo `.env` basado en `.env.example`:

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/divelog?schema=public"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="generate-with-openssl-rand-base64-32"

# OpenAI API
OPENAI_API_KEY="sk-your-api-key"

# Google Maps API
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY="your-google-maps-key"
```

### 4. Configurar la base de datos
```bash
# Generar cliente Prisma
npm run prisma:generate

# Aplicar schema a la base de datos
npm run prisma:push

# (Opcional) Abrir Prisma Studio
npm run prisma:studio
```

### 5. Iniciar el servidor de desarrollo
```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:3000`

## 📊 Schema de Base de Datos

### Modelos Principales

#### User
- Información básica del usuario
- Nivel de certificación
- Total de buceos realizados

#### PlannedDive
- Buceos planificados con todos los detalles
- Recomendaciones de IA
- Checklists personalizados
- Recursos de seguridad

#### LoggedDive
- Registro completo de buceos realizados
- Parámetros técnicos
- Condiciones ambientales
- Observaciones y calificación

#### Equipment
- Inventario de equipo personal
- Estado y disponibilidad
- Fechas de mantenimiento

#### EmergencyContact
- Contactos de emergencia del usuario
- Relación y prioridad

#### SafetyResource
- Cámaras hiperbáricas
- Hospitales
- Centros de buceo
- Coordenadas geográficas

## 🔑 API Endpoints

### Autenticación
- `POST /api/auth/signup` - Registro de usuario
- `POST /api/auth/signin` - Inicio de sesión (NextAuth)

### Buceos Planificados
- `GET /api/dives/planned` - Listar buceos planificados
- `POST /api/dives/planned` - Crear buceo planificado
- `GET /api/dives/planned/[id]` - Obtener buceo específico
- `PUT /api/dives/planned/[id]` - Actualizar buceo
- `DELETE /api/dives/planned/[id]` - Eliminar buceo

### Buceos Registrados
- `GET /api/dives/logged` - Listar buceos registrados
- `POST /api/dives/logged` - Registrar buceo completado

### IA
- `POST /api/ai/recommendations` - Obtener recomendaciones de IA
- `POST /api/ai/checklist` - Generar checklist personalizado

### Equipo
- `GET /api/equipment` - Listar equipo
- `POST /api/equipment` - Agregar equipo

### Contactos de Emergencia
- `GET /api/emergency-contacts` - Listar contactos
- `POST /api/emergency-contacts` - Agregar contacto

### Recursos de Seguridad
- `POST /api/safety/nearby` - Buscar recursos cercanos

## 🎨 Diseño y UX

### Dark Mode
- Paleta de colores personalizada con tema oceánico
- Alto contraste para legibilidad
- Transiciones suaves

### Responsive
- Diseño móvil-first
- Optimizado para tablets y desktop
- Grid adaptativo

### Accesibilidad
- Etiquetas semánticas
- Contraste WCAG AAA
- Navegación por teclado

## 🔒 Seguridad

### Mejores Prácticas Implementadas
- Hash de contraseñas con bcryptjs
- Autenticación con JWT
- Validación de datos con Zod
- Protección CSRF
- Variables de entorno para secretos
- Sanitización de inputs

### Datos Sensibles
- Contactos de emergencia encriptados
- Información personal protegida
- Sesiones seguras con NextAuth

## 🚢 Despliegue

### Vercel (Recomendado)
```bash
# Instalar Vercel CLI
npm i -g vercel

# Desplegar
vercel
```

### Variables de Entorno en Producción
Asegúrate de configurar todas las variables de entorno en tu plataforma de hosting:
- DATABASE_URL
- NEXTAUTH_SECRET
- NEXTAUTH_URL
- OPENAI_API_KEY
- NEXT_PUBLIC_GOOGLE_MAPS_API_KEY

### Base de Datos
Se recomienda usar servicios gestionados:
- **Supabase** (PostgreSQL)
- **Neon** (PostgreSQL serverless)
- **Railway** (PostgreSQL)

## 📱 Funcionalidades Futuras

- [ ] App móvil con React Native
- [ ] Integración con dispositivos de buceo (computadoras)
- [ ] Compartir buceos en redes sociales
- [ ] Estadísticas avanzadas y gráficos
- [ ] Modo offline con sincronización
- [ ] Exportación de logbook en PDF
- [ ] Integración con centros de buceo
- [ ] Sistema de buddies y grupos
- [ ] Fotografías y videos de buceos
- [ ] Gamificación y logros

## 🤝 Contribución

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT.

## 👥 Autor

Desarrollado con ❤️ para la comunidad de buceo

## 🙏 Agradecimientos

- OpenAI por la API de IA
- Comunidad de Next.js
- Todos los buceadores que hacen del océano un lugar mejor

---

**¡Bucea seguro! 🤿🌊**
