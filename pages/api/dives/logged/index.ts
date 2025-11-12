import { NextApiRequest, NextApiResponse } from 'next'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const createLoggedDiveSchema = z.object({
  title: z.string().min(1),
  destination: z.string().min(1),
  diveSite: z.string().min(1),
  diveDate: z.string(),
  diveType: z.string(),
  maxDepth: z.number(),
  avgDepth: z.number().optional(),
  bottomTime: z.number(),
  surfaceInterval: z.number().optional(),
  waterTemp: z.number().optional(),
  visibility: z.number().optional(),
  current: z.string().optional(),
  waveCondition: z.string().optional(),
  gasType: z.string().optional(),
  tankPressureStart: z.number().optional(),
  tankPressureEnd: z.number().optional(),
  weightUsed: z.number().optional(),
  suitType: z.string().optional(),
  marineLifeSeen: z.string().optional(),
  observations: z.string().optional(),
  rating: z.number().min(1).max(5).optional(),
  buddyName: z.string().optional(),
  diveGuide: z.string().optional(),
  incidents: z.string().optional(),
  plannedDiveId: z.string().optional(),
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
      const dives = await prisma.loggedDive.findMany({
        where: { userId: session.user.id },
        orderBy: { diveDate: 'desc' },
      })

      return res.status(200).json(dives)
    } catch (error) {
      console.error('Error fetching logged dives:', error)
      return res.status(500).json({ message: 'Error al obtener buceos registrados' })
    }
  }

  if (req.method === 'POST') {
    try {
      const body = createLoggedDiveSchema.parse(req.body)

      const dive = await prisma.loggedDive.create({
        data: {
          ...body,
          userId: session.user.id,
          diveDate: new Date(body.diveDate),
        },
      })

      // Update user's total dives count
      await prisma.user.update({
        where: { id: session.user.id },
        data: {
          totalDives: {
            increment: 1,
          },
        },
      })

      // If this was converted from a planned dive, update its status
      if (body.plannedDiveId) {
        await prisma.plannedDive.update({
          where: { id: body.plannedDiveId },
          data: {
            status: 'completed',
            loggedDiveId: dive.id,
          },
        })
      }

      return res.status(201).json(dive)
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: 'Datos inválidos', errors: error.errors })
      }

      console.error('Error creating logged dive:', error)
      return res.status(500).json({ message: 'Error al crear buceo registrado' })
    }
  }

  return res.status(405).json({ message: 'Method not allowed' })
}
