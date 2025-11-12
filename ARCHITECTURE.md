# 🏗️ Arquitectura de DiveLog

## Visión General

DiveLog es una aplicación web full-stack construida con Next.js que sigue el patrón de arquitectura moderna de aplicaciones JAMstack con Server-Side Rendering (SSR) y API Routes.

## Stack Tecnológico

### Frontend
```
React (18.3.1)
  ├── Next.js (14.2.3) - Framework
  ├── TypeScript - Tipado estático
  ├── Tailwind CSS - Estilos
  └── React Hook Form - Gestión de formularios
```

### Backend
```
Next.js API Routes
  ├── NextAuth.js - Autenticación
  ├── Prisma ORM - Base de datos
  └── PostgreSQL - Almacenamiento
```

### Servicios Externos
```
APIs
  ├── OpenAI - Recomendaciones de IA
  ├── Google Maps - Geolocalización
  └── Leaflet - Mapas interactivos
```

## Patrones de Diseño

### 1. Component-Based Architecture

Todos los componentes UI siguen el patrón de componentes reutilizables:

```
components/
  ├── ui/           # Componentes base (Button, Input, Card)
  ├── layout/       # Componentes de estructura (Navbar, Layout)
  ├── dives/        # Componentes específicos de buceo
  └── safety/       # Componentes de seguridad
```

**Principios:**
- Single Responsibility Principle
- Composición sobre herencia
- Props drilling mínimo
- TypeScript para type safety

### 2. API Route Pattern

Cada módulo tiene sus propios endpoints organizados:

```
pages/api/
  ├── auth/         # Autenticación
  ├── dives/        # CRUD de buceos
  ├── ai/           # Servicios de IA
  ├── equipment/    # Gestión de equipo
  └── safety/       # Recursos de seguridad
```

**Estructura de endpoint:**
```typescript
export default async function handler(req, res) {
  // 1. Verificar autenticación
  const session = await getServerSession(req, res, authOptions)

  // 2. Validar método HTTP
  if (req.method !== 'POST') return res.status(405)

  // 3. Validar datos con Zod
  const data = schema.parse(req.body)

  // 4. Lógica de negocio
  const result = await prisma.model.create({ data })

  // 5. Respuesta
  return res.status(200).json(result)
}
```

### 3. Database Layer (Prisma)

Prisma actúa como capa de abstracción para la base de datos:

```
lib/
  └── prisma.ts    # Cliente singleton de Prisma
```

**Ventajas:**
- Type-safe queries
- Migraciones automáticas
- Relaciones bien definidas
- Query optimization

### 4. Authentication Flow

NextAuth.js maneja todo el flujo de autenticación:

```
Usuario → Formulario → API Route → NextAuth
                                      ↓
                              Validación de credenciales
                                      ↓
                              Generación de JWT
                                      ↓
                              Session almacenada
```

## Flujo de Datos

### Flujo de Planificación de Buceo

```
1. Usuario completa formulario
   ↓
2. [Opcional] Solicita recomendaciones de IA
   ↓
3. Frontend → POST /api/ai/recommendations
   ↓
4. API Route → OpenAI API
   ↓
5. Respuesta con recomendaciones
   ↓
6. Usuario revisa y ajusta plan
   ↓
7. Frontend → POST /api/dives/planned
   ↓
8. Validación con Zod
   ↓
9. Prisma → PostgreSQL (INSERT)
   ↓
10. Redirección a vista de detalle
```

### Flujo de Búsqueda de Recursos de Seguridad

```
1. Usuario selecciona destino
   ↓
2. Frontend obtiene coordenadas del destino
   ↓
3. POST /api/safety/nearby
   ↓
4. Query a SafetyResource con geolocalización
   ↓
5. Cálculo de distancias (Haversine formula)
   ↓
6. Ordenamiento por proximidad
   ↓
7. Respuesta con recursos cercanos
   ↓
8. Renderizado en mapa/tarjetas
```

## Estructura de Base de Datos

### Relaciones Principales

```
User (1) ───< (N) PlannedDive
User (1) ───< (N) LoggedDive
User (1) ───< (N) Equipment
User (1) ───< (N) EmergencyContact
User (1) ──── (1) UserPreferences

PlannedDive (1) ──── (0..1) LoggedDive
```

### Índices para Performance

```sql
-- Búsquedas frecuentes por usuario
INDEX ON PlannedDive(userId)
INDEX ON LoggedDive(userId)

-- Ordenamiento por fecha
INDEX ON PlannedDive(plannedDate)
INDEX ON LoggedDive(diveDate)

-- Geolocalización
INDEX ON SafetyResource(latitude, longitude)

-- Búsqueda por tipo
INDEX ON SafetyResource(type)
```

## Seguridad

### Capas de Seguridad

1. **Autenticación**
   - NextAuth.js con JWT
   - Hash de contraseñas con bcryptjs (12 rounds)
   - Session-based authentication

2. **Autorización**
   - Middleware en API routes
   - Verificación de sesión en cada request
   - Validación de ownership de recursos

3. **Validación de Datos**
   - Zod schemas para todas las entradas
   - Sanitización de inputs
   - Type checking con TypeScript

4. **HTTPS & Headers**
   - Secure cookies (production)
   - CORS configurado
   - Content Security Policy

### Ejemplo de Middleware de Autenticación

```typescript
export default async function handler(req, res) {
  // Verificar sesión
  const session = await getServerSession(req, res, authOptions)

  if (!session?.user) {
    return res.status(401).json({ message: 'No autenticado' })
  }

  // Verificar ownership
  const resource = await prisma.dive.findFirst({
    where: {
      id: req.query.id,
      userId: session.user.id
    }
  })

  if (!resource) {
    return res.status(404).json({ message: 'No encontrado' })
  }

  // Continuar con la lógica
}
```

## Optimizaciones

### 1. Performance del Cliente

- **Code Splitting**: Next.js automático por página
- **Lazy Loading**: Componentes pesados cargados bajo demanda
- **Image Optimization**: Next.js Image component
- **Caching**: SWR para fetching de datos

### 2. Performance del Servidor

- **Connection Pooling**: Prisma maneja conexiones eficientemente
- **Query Optimization**: Índices en campos frecuentemente consultados
- **API Response Caching**: Headers de caché apropiados

### 3. Build Optimization

```javascript
// next.config.js
module.exports = {
  reactStrictMode: true,
  swcMinify: true,
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
}
```

## Escalabilidad

### Estrategias de Escalado

1. **Horizontal Scaling**
   - Stateless API routes permiten múltiples instancias
   - Session storage en base de datos (no en memoria)

2. **Database Scaling**
   - Read replicas para queries de lectura
   - Connection pooling
   - Índices optimizados

3. **CDN & Caching**
   - Static assets servidos por CDN
   - API responses cacheadas cuando apropiado
   - ISR (Incremental Static Regeneration) para páginas estáticas

## Monitoreo y Debugging

### Logging

```typescript
// Desarrollo
if (process.env.NODE_ENV === 'development') {
  console.log('Debug info:', data)
}

// Producción (usar servicio de logging)
logger.error('Error processing request', {
  error: err,
  context: { userId, action }
})
```

### Error Handling

```typescript
try {
  // Lógica de negocio
} catch (error) {
  console.error('Error:', error)

  if (error instanceof ZodError) {
    return res.status(400).json({
      message: 'Validación fallida',
      errors: error.errors
    })
  }

  return res.status(500).json({
    message: 'Error interno del servidor'
  })
}
```

## Testing Strategy

### Recomendaciones para Testing

1. **Unit Tests**
   - Funciones de utilidad (`lib/utils.ts`)
   - Helpers de geolocalización
   - Validaciones

2. **Integration Tests**
   - API endpoints
   - Flujos de autenticación
   - CRUD operations

3. **E2E Tests**
   - Flujos de usuario completos
   - Playwright o Cypress

## CI/CD Pipeline

### Pipeline Recomendado

```yaml
1. Commit → GitHub
2. CI Runner ejecuta:
   - Linting (ESLint)
   - Type checking (TypeScript)
   - Tests unitarios
   - Build
3. Deploy a Staging
4. Tests E2E en Staging
5. Deploy a Production (manual approval)
```

## Mejores Prácticas

### Code Organization

- Un componente por archivo
- Nombres descriptivos
- Comentarios para lógica compleja
- Constantes extraídas a archivos separados

### Git Workflow

- Feature branches
- Pull requests con revisión
- Commits semánticos
- Branch protection en main

### Environment Management

- `.env.local` para desarrollo
- Variables de entorno en hosting para producción
- Secrets nunca en código
- `.env.example` actualizado

---

Esta arquitectura provee una base sólida, escalable y mantenible para DiveLog, siguiendo las mejores prácticas de la industria y aprovechando al máximo el ecosistema de Next.js.
