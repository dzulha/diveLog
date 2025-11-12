import { NextApiRequest, NextApiResponse } from 'next'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { findNearestResources } from '@/lib/geolocation'

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const session = await getServerSession(req, res, authOptions)

  if (!session?.user) {
    return res.status(401).json({ message: 'No autenticado' })
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' })
  }

  const { latitude, longitude, type, limit } = req.body

  if (!latitude || !longitude) {
    return res.status(400).json({ message: 'Coordenadas son requeridas' })
  }

  try {
    let query: any = {}

    if (type) {
      query.type = type
    }

    const allResources = await prisma.safetyResource.findMany({
      where: query,
    })

    const nearestResources = findNearestResources(
      { latitude, longitude },
      allResources as any,
      limit || 5
    )

    return res.status(200).json({ resources: nearestResources })
  } catch (error) {
    console.error('Error finding nearby resources:', error)
    return res.status(500).json({ message: 'Error al buscar recursos cercanos' })
  }
}
