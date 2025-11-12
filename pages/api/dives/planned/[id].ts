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

  const { id } = req.query

  if (typeof id !== 'string') {
    return res.status(400).json({ message: 'ID inválido' })
  }

  if (req.method === 'GET') {
    try {
      const dive = await prisma.plannedDive.findFirst({
        where: {
          id,
          userId: session.user.id,
        },
      })

      if (!dive) {
        return res.status(404).json({ message: 'Buceo no encontrado' })
      }

      return res.status(200).json(dive)
    } catch (error) {
      console.error('Error fetching planned dive:', error)
      return res.status(500).json({ message: 'Error al obtener buceo' })
    }
  }

  if (req.method === 'PUT') {
    try {
      const dive = await prisma.plannedDive.updateMany({
        where: {
          id,
          userId: session.user.id,
        },
        data: req.body,
      })

      if (dive.count === 0) {
        return res.status(404).json({ message: 'Buceo no encontrado' })
      }

      const updatedDive = await prisma.plannedDive.findUnique({
        where: { id },
      })

      return res.status(200).json(updatedDive)
    } catch (error) {
      console.error('Error updating planned dive:', error)
      return res.status(500).json({ message: 'Error al actualizar buceo' })
    }
  }

  if (req.method === 'DELETE') {
    try {
      const dive = await prisma.plannedDive.deleteMany({
        where: {
          id,
          userId: session.user.id,
        },
      })

      if (dive.count === 0) {
        return res.status(404).json({ message: 'Buceo no encontrado' })
      }

      return res.status(200).json({ message: 'Buceo eliminado' })
    } catch (error) {
      console.error('Error deleting planned dive:', error)
      return res.status(500).json({ message: 'Error al eliminar buceo' })
    }
  }

  return res.status(405).json({ message: 'Method not allowed' })
}
