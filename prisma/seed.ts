import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding database...')

  // Seed Safety Resources
  const safetyResources = [
    // México - Caribe
    {
      type: 'hyperbaric_chamber',
      name: 'Cámara Hiperbárica Riviera Maya',
      address: 'Av. Constituyentes, Playa del Carmen',
      city: 'Playa del Carmen',
      country: 'México',
      phone: '+52 984 803 1058',
      emergencyPhone: '+52 984 803 1058',
      latitude: 20.6296,
      longitude: -87.0739,
      hours24_7: true,
      verified: true,
      notes: 'Cámara hiperbárica especializada en accidentes de buceo',
    },
    {
      type: 'hyperbaric_chamber',
      name: 'Centro Médico de Especialidades',
      address: 'Av. Rafael E. Melgar, Cozumel',
      city: 'Cozumel',
      country: 'México',
      phone: '+52 987 872 5070',
      emergencyPhone: '+52 987 872 5070',
      latitude: 20.5083,
      longitude: -86.9458,
      hours24_7: true,
      verified: true,
    },
    {
      type: 'hospital',
      name: 'Hospital Médica San Miguel',
      address: 'Calle 6 Norte, Cozumel',
      city: 'Cozumel',
      country: 'México',
      phone: '+52 987 872 0103',
      emergencyPhone: '+52 987 872 0103',
      latitude: 20.5083,
      longitude: -86.9458,
      hours24_7: true,
      verified: true,
    },
    {
      type: 'dive_center',
      name: 'Blue Life Diving',
      address: 'Av. 5ta entre Calles 2 y 4, Playa del Carmen',
      city: 'Playa del Carmen',
      country: 'México',
      phone: '+52 984 147 3458',
      latitude: 20.6296,
      longitude: -87.0739,
      hours24_7: false,
      verified: true,
      operatingHours: {
        monday: '8:00-18:00',
        tuesday: '8:00-18:00',
        wednesday: '8:00-18:00',
        thursday: '8:00-18:00',
        friday: '8:00-18:00',
        saturday: '8:00-18:00',
        sunday: '8:00-18:00',
      },
    },
    // México - Pacífico
    {
      type: 'hyperbaric_chamber',
      name: 'Cámara Hiperbárica Cabo',
      address: 'Blvd. Marina, Cabo San Lucas',
      city: 'Cabo San Lucas',
      country: 'México',
      phone: '+52 624 143 3666',
      emergencyPhone: '+52 624 143 3666',
      latitude: 22.8905,
      longitude: -109.9167,
      hours24_7: true,
      verified: true,
    },
    // Destinos internacionales populares
    {
      type: 'hyperbaric_chamber',
      name: 'Hyperbaric Medical Center',
      address: 'Cairns, Queensland',
      city: 'Cairns',
      country: 'Australia',
      phone: '+61 7 4052 1111',
      emergencyPhone: '+61 7 4052 1111',
      latitude: -16.9186,
      longitude: 145.7781,
      hours24_7: true,
      verified: true,
    },
    {
      type: 'hyperbaric_chamber',
      name: 'Sharm El Sheikh Hyperbaric Medical Center',
      address: 'Peace Road, Sharm El Sheikh',
      city: 'Sharm El Sheikh',
      country: 'Egipto',
      phone: '+20 69 3661011',
      emergencyPhone: '+20 69 3661011',
      latitude: 27.9158,
      longitude: 34.3300,
      hours24_7: true,
      verified: true,
    },
    {
      type: 'hyperbaric_chamber',
      name: 'BIAA Hyperbaric Chamber',
      address: 'Sanur, Denpasar',
      city: 'Bali',
      country: 'Indonesia',
      phone: '+62 361 288 3701',
      emergencyPhone: '+62 361 288 3701',
      latitude: -8.3405,
      longitude: 115.092,
      hours24_7: true,
      verified: true,
    },
  ]

  console.log('Creating safety resources...')
  for (const resource of safetyResources) {
    await prisma.safetyResource.create({
      data: resource,
    })
  }

  console.log('✅ Seed completed successfully')
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
