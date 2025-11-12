import { NextApiRequest, NextApiResponse } from 'next'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { generateDiveChecklist } from '@/lib/openai'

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

  const { destination, diveType } = req.body

  if (!destination || !diveType) {
    return res.status(400).json({ message: 'Destino y tipo de buceo son requeridos' })
  }

  try {
    const checklist = await generateDiveChecklist({
      destination,
      diveType,
    })

    return res.status(200).json({ checklist })
  } catch (error) {
    console.error('Error generating checklist:', error)
    return res.status(500).json({ message: 'Error al generar checklist' })
  }
}
