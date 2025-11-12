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
      const contacts = await prisma.emergencyContact.findMany({
        where: { userId: session.user.id },
        orderBy: { isPrimary: 'desc' },
      })

      return res.status(200).json(contacts)
    } catch (error) {
      console.error('Error fetching emergency contacts:', error)
      return res.status(500).json({ message: 'Error al obtener contactos de emergencia' })
    }
  }

  if (req.method === 'POST') {
    try {
      const contact = await prisma.emergencyContact.create({
        data: {
          ...req.body,
          userId: session.user.id,
        },
      })

      return res.status(201).json(contact)
    } catch (error) {
      console.error('Error creating emergency contact:', error)
      return res.status(500).json({ message: 'Error al crear contacto de emergencia' })
    }
  }

  return res.status(405).json({ message: 'Method not allowed' })
}
