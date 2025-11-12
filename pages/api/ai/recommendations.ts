import { NextApiRequest, NextApiResponse } from 'next'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { getAIDiveSiteRecommendations, getAIEquipmentRecommendations } from '@/lib/openai'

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

  const { destination, diveType, certificationLevel, totalDives, type } = req.body

  if (!destination || !diveType) {
    return res.status(400).json({ message: 'Destino y tipo de buceo son requeridos' })
  }

  try {
    if (type === 'dive-sites') {
      const recommendations = await getAIDiveSiteRecommendations({
        destination,
        diveType,
        certificationLevel,
        totalDives,
      })

      return res.status(200).json({ recommendations })
    } else if (type === 'equipment') {
      const recommendations = await getAIEquipmentRecommendations({
        destination,
        diveType,
        certificationLevel,
      })

      return res.status(200).json({ recommendations })
    } else {
      return res.status(400).json({ message: 'Tipo de recomendación inválido' })
    }
  } catch (error) {
    console.error('Error getting AI recommendations:', error)
    return res.status(500).json({ message: 'Error al obtener recomendaciones' })
  }
}
