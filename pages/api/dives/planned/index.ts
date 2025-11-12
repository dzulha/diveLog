import { NextApiRequest, NextApiResponse } from 'next'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const createPlannedDiveSchema = z.object({
  title: z.string().min(1),
  destination: z.string().min(1),
  diveSite: z.string().optional(),
  plannedDate: z.string().optional(),
  diveType: z.string(),
  maxDepth: z.number().optional(),
  plannedDuration: z.number().optional(),
  requiredEquipment: z.array(z.any()).optional(),
  notes: z.string().optional(),
})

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
      const dives = await prisma.plannedDive.findMany({
        where: { userId: session.user.id },
        orderBy: { plannedDate: 'asc' },
      })

      return res.status(200).json(dives)
    } catch (error) {
      console.error('Error fetching planned dives:', error)
      return res.status(500).json({ message: 'Error al obtener buceos planificados' })
    }
  }

  if (req.method === 'POST') {
    try {
      const body = createPlannedDiveSchema.parse(req.body)

      const dive = await prisma.plannedDive.create({
        data: {
          ...body,
          userId: session.user.id,
          plannedDate: body.plannedDate ? new Date(body.plannedDate) : null,
        },
      })

      return res.status(201).json(dive)
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: 'Datos inválidos', errors: error.errors })
      }

      console.error('Error creating planned dive:', error)
      return res.status(500).json({ message: 'Error al crear buceo planificado' })
    }
  }

  return res.status(405).json({ message: 'Method not allowed' })
}
