import { NextApiRequest, NextApiResponse } from 'next'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const session = await getServerSession(req, res, authOptions)

  if (!session?.user) {
    return res.status(401).json({ message: 'No autenticado' })
  }

  if (req.method === 'GET') {
    try {
      const equipment = await prisma.equipment.findMany({
        where: { userId: session.user.id },
        orderBy: { category: 'asc' },
      })

      return res.status(200).json(equipment)
    } catch (error) {
      console.error('Error fetching equipment:', error)
      return res.status(500).json({ message: 'Error al obtener equipo' })
    }
  }

  if (req.method === 'POST') {
    try {
      const equipment = await prisma.equipment.create({
        data: {
          ...req.body,
          userId: session.user.id,
        },
      })

      return res.status(201).json(equipment)
    } catch (error) {
      console.error('Error creating equipment:', error)
      return res.status(500).json({ message: 'Error al crear equipo' })
    }
  }

  return res.status(405).json({ message: 'Method not allowed' })
}
