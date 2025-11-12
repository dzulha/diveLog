# 🤝 Guía de Contribución

¡Gracias por tu interés en contribuir a DiveLog! Esta guía te ayudará a configurar tu entorno de desarrollo y entender el proceso de contribución.

## 📋 Requisitos Previos

- Node.js 18 o superior
- npm o yarn
- PostgreSQL 14 o superior
- Git
- Editor de código (recomendado: VS Code)

## 🚀 Configuración del Entorno de Desarrollo

### 1. Fork y Clonar

```bash
# Fork el repositorio en GitHub, luego:
git clone https://github.com/tu-usuario/diveLog.git
cd diveLog
```

### 2. Instalar Dependencias

```bash
npm install
```

### 3. Configurar Base de Datos Local

```bash
# Con Docker
docker run --name divelog-dev \
  -e POSTGRES_PASSWORD=dev123 \
  -e POSTGRES_USER=divelog \
  -e POSTGRES_DB=divelog_dev \
  -p 5432:5432 \
  -d postgres:14
```

### 4. Variables de Entorno

Copia `.env.example` a `.env` y configura:

```env
DATABASE_URL="postgresql://divelog:dev123@localhost:5432/divelog_dev?schema=public"
NEXTAUTH_SECRET="dev-secret-change-in-production"
NEXTAUTH_URL="http://localhost:3000"
```

### 5. Configurar Base de Datos

```bash
# Ejecutar setup completo
npm run setup
```

Este comando:
- Genera el cliente Prisma
- Aplica el schema a la base de datos
- Ejecuta el seed con datos de ejemplo

### 6. Iniciar Desarrollo

```bash
npm run dev
```

## 🏗️ Estructura del Proyecto

```
diveLog/
├── components/      # Componentes React reutilizables
│   ├── ui/         # Componentes base (Button, Input, etc.)
│   ├── layout/     # Layout components
│   ├── dives/      # Componentes específicos de buceo
│   └── safety/     # Componentes de seguridad
├── lib/            # Utilidades y helpers
│   ├── prisma.ts   # Cliente de base de datos
│   ├── auth.ts     # Configuración de autenticación
│   ├── utils.ts    # Funciones de utilidad
│   ├── openai.ts   # Integración con IA
│   └── geolocation.ts
├── pages/          # Páginas y API routes
│   ├── api/        # API endpoints
│   ├── auth/       # Páginas de autenticación
│   ├── dashboard/  # Dashboard del usuario
│   └── dives/      # Páginas de buceo
├── prisma/         # Schema y migraciones
│   ├── schema.prisma
│   └── seed.ts
├── types/          # Tipos de TypeScript
└── app/            # Estilos globales
```

## 📝 Estándares de Código

### TypeScript

- **Siempre usa tipos explícitos** para props y funciones
- **Evita `any`** a menos que sea absolutamente necesario
- **Usa interfaces** para objetos complejos

```typescript
// ✅ Bien
interface DiveCardProps {
  dive: Dive
  onClick: () => void
}

// ❌ Mal
function DiveCard(props: any) { }
```

### React Components

- **Componentes funcionales** con hooks
- **Props destructuring** en la firma de la función
- **Export default** para el componente principal

```typescript
// ✅ Bien
export default function Button({ variant, onClick, children }: ButtonProps) {
  return <button>{children}</button>
}

// ❌ Mal
export default function Button(props) {
  return <button>{props.children}</button>
}
```

### Naming Conventions

- **Componentes**: PascalCase (`DiveCard.tsx`)
- **Funciones**: camelCase (`formatDate`)
- **Constantes**: UPPER_SNAKE_CASE (`API_BASE_URL`)
- **Archivos**: kebab-case para utilidades (`use-dive-data.ts`)

### Estilos

- **Usa Tailwind CSS** para estilos
- **Clases en orden**: layout → display → espaciado → colores
- **Usa el helper `cn()`** para clases condicionales

```typescript
// ✅ Bien
<div className={cn(
  "flex items-center gap-4",
  "p-4 rounded-lg",
  "bg-dark-surface text-dark-text-primary",
  isActive && "border-ocean-500"
)} />
```

## 🔄 Flujo de Contribución

### 1. Crear una Rama

```bash
git checkout -b feature/nombre-de-feature
# o
git checkout -b fix/descripcion-del-fix
```

**Convenciones de nombres de rama:**
- `feature/` - Nueva funcionalidad
- `fix/` - Corrección de bug
- `docs/` - Cambios en documentación
- `refactor/` - Refactorización de código
- `test/` - Agregar o modificar tests

### 2. Hacer Cambios

- Escribe código limpio y bien documentado
- Sigue los estándares de código
- Agrega comentarios para lógica compleja

### 3. Commit

Usa commits semánticos:

```bash
git commit -m "feat: agregar formulario de contactos de emergencia"
git commit -m "fix: corregir cálculo de distancia en geolocalización"
git commit -m "docs: actualizar README con instrucciones de deployment"
```

**Tipos de commit:**
- `feat:` - Nueva funcionalidad
- `fix:` - Corrección de bug
- `docs:` - Documentación
- `style:` - Formato, no afecta código
- `refactor:` - Refactorización
- `test:` - Tests
- `chore:` - Tareas de mantenimiento

### 4. Push y Pull Request

```bash
git push origin feature/nombre-de-feature
```

Luego crea un Pull Request en GitHub:

1. Título descriptivo
2. Descripción detallada de los cambios
3. Screenshots si hay cambios visuales
4. Referencia a issues relacionados

**Template de PR:**

```markdown
## Descripción
Breve descripción de los cambios

## Tipo de cambio
- [ ] Bug fix
- [ ] Nueva funcionalidad
- [ ] Breaking change
- [ ] Documentación

## ¿Cómo se ha probado?
Describe las pruebas realizadas

## Checklist
- [ ] Mi código sigue los estándares del proyecto
- [ ] He comentado código complejo
- [ ] He actualizado la documentación
- [ ] Mis cambios no generan nuevas advertencias
```

## 🧪 Testing

### Ejecutar Tests (cuando estén implementados)

```bash
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Coverage
npm run test:coverage
```

### Escribir Tests

```typescript
// Ejemplo de test unitario
describe('formatDate', () => {
  it('should format date correctly', () => {
    const date = new Date('2024-01-15')
    expect(formatDate(date)).toBe('15 de enero de 2024')
  })
})
```

## 📚 Documentación

### Comentarios en Código

```typescript
/**
 * Calcula la distancia entre dos puntos geográficos usando la fórmula de Haversine
 * @param lat1 - Latitud del primer punto
 * @param lon1 - Longitud del primer punto
 * @param lat2 - Latitud del segundo punto
 * @param lon2 - Longitud del segundo punto
 * @returns Distancia en kilómetros
 */
export function calculateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  // Implementación...
}
```

### Actualizar README

Si agregas nuevas funcionalidades, actualiza:
- README.md
- ARCHITECTURE.md (si afecta arquitectura)
- QUICKSTART.md (si afecta configuración inicial)

## 🐛 Reportar Bugs

### Template de Issue

```markdown
**Describe el bug**
Descripción clara del problema

**Pasos para reproducir**
1. Ir a '...'
2. Hacer clic en '...'
3. Ver error

**Comportamiento esperado**
Qué debería suceder

**Screenshots**
Si aplica

**Entorno**
- OS: [ej. macOS, Windows]
- Browser: [ej. Chrome 120]
- Node version: [ej. 18.17.0]
```

## 💡 Sugerir Funcionalidades

### Template de Feature Request

```markdown
**¿Cuál es el problema que resuelve?**
Descripción del problema

**Solución propuesta**
Cómo debería funcionar

**Alternativas consideradas**
Otras posibles soluciones

**Contexto adicional**
Cualquier otra información relevante
```

## 🔍 Code Review

### Como Reviewer

- Sé constructivo y amable
- Explica el "por qué" de tus sugerencias
- Aprueba si los cambios son buenos
- Solicita cambios si es necesario

### Como Contributor

- Responde a todos los comentarios
- Haz los cambios solicitados
- Agradece el feedback

## 🎯 Prioridades de Desarrollo

### Alto Prioridad
- Corrección de bugs críticos
- Mejoras de seguridad
- Problemas de performance

### Medio Prioridad
- Nuevas funcionalidades planificadas
- Mejoras de UX
- Refactorizaciones

### Bajo Prioridad
- Nice-to-have features
- Optimizaciones menores
- Mejoras de documentación

## 📞 Obtener Ayuda

- **Issues**: Para bugs y feature requests
- **Discussions**: Para preguntas generales
- **Email**: Para asuntos privados

## 🎉 Reconocimientos

Todos los contribuidores serán reconocidos en el README.

---

**¡Gracias por contribuir a DiveLog! 🤿🌊**
