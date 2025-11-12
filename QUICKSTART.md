# 🚀 Guía de Inicio Rápido - DiveLog

Esta guía te ayudará a poner en marcha DiveLog en menos de 10 minutos.

## Paso 1: Instalar Dependencias

```bash
npm install
```

## Paso 2: Configurar Base de Datos PostgreSQL

### Opción A: Local con Docker (Recomendado)

```bash
# Iniciar PostgreSQL con Docker
docker run --name divelog-postgres \
  -e POSTGRES_PASSWORD=divelog123 \
  -e POSTGRES_USER=divelog \
  -e POSTGRES_DB=divelog \
  -p 5432:5432 \
  -d postgres:14
```

### Opción B: PostgreSQL Local

Asegúrate de tener PostgreSQL instalado y crea una base de datos:

```sql
CREATE DATABASE divelog;
CREATE USER divelog WITH PASSWORD 'divelog123';
GRANT ALL PRIVILEGES ON DATABASE divelog TO divelog;
```

### Opción C: Servicio Cloud (Supabase, Neon, Railway)

1. Crea una cuenta en [Supabase](https://supabase.com/) o [Neon](https://neon.tech/)
2. Crea un nuevo proyecto
3. Copia la URL de conexión de PostgreSQL

## Paso 3: Configurar Variables de Entorno

Crea un archivo `.env` en la raíz del proyecto:

```env
# Database
DATABASE_URL="postgresql://divelog:divelog123@localhost:5432/divelog?schema=public"

# NextAuth (genera un secret con: openssl rand -base64 32)
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="tu-secret-generado-aqui"

# OpenAI API (opcional para desarrollo inicial)
OPENAI_API_KEY="sk-tu-api-key"

# Google Maps API (opcional)
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY="tu-google-maps-key"
```

### Generar NEXTAUTH_SECRET

```bash
openssl rand -base64 32
```

Copia el resultado en `NEXTAUTH_SECRET`

## Paso 4: Configurar Base de Datos con Prisma

```bash
# Generar cliente Prisma
npm run prisma:generate

# Aplicar schema a la base de datos
npm run prisma:push
```

## Paso 5: (Opcional) Agregar Datos de Ejemplo

Puedes usar Prisma Studio para agregar datos manualmente:

```bash
npm run prisma:studio
```

Esto abrirá una interfaz web en `http://localhost:5555` donde puedes:
- Agregar recursos de seguridad (cámaras hiperbáricas)
- Ver la estructura de datos
- Probar la base de datos

## Paso 6: Iniciar el Servidor de Desarrollo

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:3000`

## 🎯 Primeros Pasos en la Aplicación

### 1. Crear una Cuenta
- Ve a `http://localhost:3000`
- Haz clic en "Registrarse"
- Completa el formulario de registro

### 2. Explorar el Dashboard
- Después del login, serás redirigido al Dashboard
- Verás tarjetas de acceso rápido a las funcionalidades

### 3. Planificar tu Primer Buceo
- Haz clic en "Planificar Buceo"
- Selecciona un destino (ej: Playa del Carmen, México)
- Elige tipo de buceo (ej: Recreativo)
- Haz clic en "Obtener Recomendaciones" para ver sugerencias de IA *(requiere OpenAI API)*
- Completa los detalles y guarda

### 4. Registrar un Buceo Completado
- Haz clic en "Registrar Buceo" desde el Dashboard
- Completa todos los detalles de tu inmersión
- Guarda el registro

### 5. Buscar Recursos de Seguridad
- Ve a la sección de "Seguridad" (añadir link en navbar)
- Selecciona un destino
- Busca cámaras hiperbáricas y hospitales cercanos

## 🔧 Solución de Problemas

### Error: "Can't reach database server"

**Solución:** Verifica que PostgreSQL esté corriendo:

```bash
# Si usas Docker
docker ps

# Si es local
sudo service postgresql status
```

### Error: "Module not found"

**Solución:** Reinstala las dependencias:

```bash
rm -rf node_modules package-lock.json
npm install
```

### Error de autenticación

**Solución:** Verifica que `NEXTAUTH_SECRET` esté configurado correctamente en `.env`

### Error de Prisma

**Solución:** Regenera el cliente:

```bash
npm run prisma:generate
npm run prisma:push
```

## 📝 Datos de Prueba Recomendados

### Recursos de Seguridad (SafetyResource)

Puedes agregar estos a través de Prisma Studio:

**Cámara Hiperbárica - Playa del Carmen**
```json
{
  "type": "hyperbaric_chamber",
  "name": "Cámara Hiperbárica Riviera Maya",
  "address": "Av. Constituyentes, Playa del Carmen",
  "city": "Playa del Carmen",
  "country": "México",
  "phone": "+52 984 803 1058",
  "emergencyPhone": "+52 984 803 1058",
  "latitude": 20.6296,
  "longitude": -87.0739,
  "hours24_7": true,
  "verified": true
}
```

**Hospital - Cozumel**
```json
{
  "type": "hospital",
  "name": "Hospital Médica San Miguel",
  "address": "Calle 6 Norte, Cozumel",
  "city": "Cozumel",
  "country": "México",
  "phone": "+52 987 872 0103",
  "emergencyPhone": "+52 987 872 0103",
  "latitude": 20.5083,
  "longitude": -86.9458,
  "hours24_7": true,
  "verified": true
}
```

## 🚀 Siguientes Pasos

1. **Explora todas las funcionalidades**
   - Planifica varios buceos
   - Registra buceos completados
   - Gestiona tu equipo
   - Agrega contactos de emergencia

2. **Configura las APIs opcionales**
   - OpenAI para recomendaciones de IA
   - Google Maps para mejor geolocalización

3. **Personaliza tu perfil**
   - Agrega tu nivel de certificación
   - Registra tu equipo de buceo

4. **Lee la documentación completa**
   - Consulta `README.md` para más detalles
   - Explora la estructura de la base de datos en `prisma/schema.prisma`

## 🆘 Necesitas Ayuda?

- Revisa el `README.md` para documentación completa
- Consulta los comentarios en el código
- Verifica la consola del navegador y terminal para errores

---

**¡Estás listo para comenzar! 🤿🌊**
