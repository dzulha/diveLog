# 🚀 Guía de Deployment

Esta guía cubre el proceso de deployment de DiveLog a diferentes plataformas de hosting.

## 📋 Pre-requisitos para Deployment

Antes de deployar, asegúrate de tener:

1. ✅ Código testeado y funcionando localmente
2. ✅ Variables de entorno configuradas
3. ✅ Base de datos de producción preparada
4. ✅ API keys válidas (OpenAI, Google Maps)
5. ✅ Repositorio Git configurado

## 🌐 Deployment en Vercel (Recomendado)

Vercel es la opción recomendada por su integración nativa con Next.js.

### Paso 1: Preparar la Aplicación

```bash
# Asegúrate de que el build funcione
npm run build

# Verifica que no hay errores de TypeScript
npm run lint
```

### Paso 2: Crear Cuenta en Vercel

1. Ve a [vercel.com](https://vercel.com)
2. Registra con GitHub
3. Importa el repositorio de DiveLog

### Paso 3: Configurar Variables de Entorno

En Vercel Dashboard → Settings → Environment Variables:

```env
# Database (usa servicio cloud como Supabase o Neon)
DATABASE_URL=postgresql://user:pass@host/db?sslmode=require

# NextAuth
NEXTAUTH_URL=https://tu-dominio.vercel.app
NEXTAUTH_SECRET=genera-nuevo-secret-produccion

# APIs
OPENAI_API_KEY=sk-tu-api-key
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=tu-google-maps-key
```

⚠️ **Importante:** Genera un nuevo `NEXTAUTH_SECRET` para producción:

```bash
openssl rand -base64 32
```

### Paso 4: Deploy

```bash
# Instala Vercel CLI (opcional)
npm i -g vercel

# Deploy
vercel --prod
```

O simplemente haz push a la rama main:

```bash
git push origin main
```

Vercel detectará automáticamente los cambios y deployará.

### Paso 5: Configurar Dominio (Opcional)

En Vercel Dashboard:
1. Settings → Domains
2. Agrega tu dominio personalizado
3. Configura DNS según las instrucciones

## 🐘 Base de Datos en Producción

### Opción 1: Supabase (Recomendado)

**Ventajas:**
- PostgreSQL gestionado
- Tier gratuito generoso
- Backups automáticos
- UI para gestión

**Pasos:**

1. Crea cuenta en [supabase.com](https://supabase.com)
2. Crea nuevo proyecto
3. En Settings → Database, copia el Connection String
4. Úsala como `DATABASE_URL` en Vercel

```env
DATABASE_URL=postgresql://postgres:[YOUR-PASSWORD]@db.[YOUR-PROJECT].supabase.co:5432/postgres?sslmode=require
```

5. Ejecutar migraciones:

```bash
# Desde tu máquina local con DATABASE_URL apuntando a Supabase
npm run prisma:push

# Seed inicial
npm run prisma:seed
```

### Opción 2: Neon

**Ventajas:**
- Serverless PostgreSQL
- Escalado automático
- Tier gratuito

**Pasos:**

1. Crea cuenta en [neon.tech](https://neon.tech)
2. Crea nuevo proyecto
3. Copia la connection string
4. Configura en Vercel

### Opción 3: Railway

**Ventajas:**
- PostgreSQL + Redis
- Deploy integrado
- CLI potente

**Pasos:**

1. Crea cuenta en [railway.app](https://railway.app)
2. Crea nuevo proyecto PostgreSQL
3. Conecta tu repositorio
4. Configura variables de entorno

## 🔐 Seguridad en Producción

### Headers de Seguridad

Crea `next.config.js` con headers de seguridad:

```javascript
const securityHeaders = [
  {
    key: 'X-DNS-Prefetch-Control',
    value: 'on'
  },
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains; preload'
  },
  {
    key: 'X-Frame-Options',
    value: 'SAMEORIGIN'
  },
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff'
  },
  {
    key: 'Referrer-Policy',
    value: 'origin-when-cross-origin'
  }
]

module.exports = {
  async headers() {
    return [
      {
        source: '/:path*',
        headers: securityHeaders,
      },
    ]
  },
}
```

### Variables de Entorno Sensibles

- ❌ **NUNCA** commits secrets al repositorio
- ✅ Usa variables de entorno de la plataforma
- ✅ Rota secrets periódicamente
- ✅ Usa diferentes secrets para dev/staging/prod

## 🌍 Deployment en Otras Plataformas

### Netlify

```bash
# netlify.toml
[build]
  command = "npm run build"
  publish = ".next"

[[plugins]]
  package = "@netlify/plugin-nextjs"
```

### AWS Amplify

1. Conecta repositorio
2. Configura build settings:
   - Build command: `npm run build`
   - Output directory: `.next`
3. Agrega variables de entorno

### Digital Ocean App Platform

```yaml
# .do/app.yaml
name: divelog
services:
  - name: web
    github:
      repo: tu-usuario/diveLog
      branch: main
    build_command: npm run build
    run_command: npm start
    envs:
      - key: DATABASE_URL
        value: ${db.DATABASE_URL}
      - key: NEXTAUTH_SECRET
        value: ${NEXTAUTH_SECRET}
databases:
  - name: db
    engine: PG
    version: "14"
```

## 📊 Monitoreo y Analytics

### Vercel Analytics

Agrega en `pages/_app.tsx`:

```typescript
import { Analytics } from '@vercel/analytics/react'

export default function App({ Component, pageProps }) {
  return (
    <>
      <Component {...pageProps} />
      <Analytics />
    </>
  )
}
```

### Sentry (Error Tracking)

```bash
npm install @sentry/nextjs
npx @sentry/wizard -i nextjs
```

### Logging

Para producción, considera:
- **Logtail**: Logging estructurado
- **Datadog**: Monitoreo completo
- **New Relic**: APM

## 🔄 CI/CD Pipeline

### GitHub Actions

Crea `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v3

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'

      - name: Install dependencies
        run: npm ci

      - name: Run linter
        run: npm run lint

      - name: Build
        run: npm run build

      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
```

## 🧪 Staging Environment

Configura un entorno de staging:

1. **Branch Strategy:**
   - `main` → Production
   - `staging` → Staging environment

2. **En Vercel:**
   - Crea proyecto separado para staging
   - Conecta branch `staging`
   - Usa base de datos de staging

3. **Variables de Entorno:**
   ```env
   DATABASE_URL=postgresql://staging-db...
   NEXTAUTH_URL=https://divelog-staging.vercel.app
   ```

## 📈 Performance Optimization

### Image Optimization

Next.js optimiza imágenes automáticamente. Asegúrate de usar:

```typescript
import Image from 'next/image'

<Image
  src="/dive-photo.jpg"
  alt="Dive photo"
  width={800}
  height={600}
  priority // Para imágenes above-the-fold
/>
```

### Caching Strategy

```javascript
// next.config.js
module.exports = {
  async headers() {
    return [
      {
        source: '/static/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ]
  },
}
```

## 🔍 Checklist Pre-Deploy

- [ ] Build local exitoso (`npm run build`)
- [ ] Todas las variables de entorno configuradas
- [ ] Base de datos de producción lista
- [ ] Migraciones ejecutadas
- [ ] Datos seed cargados (SafetyResources)
- [ ] NEXTAUTH_SECRET único para producción
- [ ] NEXTAUTH_URL apunta a dominio de producción
- [ ] API keys válidas y con límites apropiados
- [ ] Tests pasando (si existen)
- [ ] README actualizado con URL de producción

## 🚨 Troubleshooting

### Error: "Module not found"

**Solución:**
```bash
# Limpia y reinstala
rm -rf .next node_modules
npm install
npm run build
```

### Error: "Can't connect to database"

**Solución:**
- Verifica que DATABASE_URL incluya `?sslmode=require` para producción
- Confirma que las credenciales son correctas
- Verifica firewall de la base de datos

### Error 500 en API Routes

**Solución:**
- Revisa logs en Vercel Dashboard
- Verifica que todas las variables de entorno estén configuradas
- Confirma que NEXTAUTH_SECRET existe

### Build timeout

**Solución:**
- Optimiza dependencias
- Verifica que no hay imports innecesarios
- Considera usar build cache de Vercel

## 📞 Soporte

Si encuentras problemas:

1. Revisa logs en Vercel Dashboard
2. Consulta la documentación de Next.js
3. Verifica variables de entorno
4. Revisa issues en GitHub

---

**¡Tu aplicación DiveLog está lista para producción! 🚀🌊**
