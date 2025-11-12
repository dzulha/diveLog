import axios from 'axios'

interface AIRecommendationRequest {
  destination: string
  diveType: string
  certificationLevel?: string
  totalDives?: number
  preferences?: string
}

interface DiveSiteRecommendation {
  name: string
  description: string
  difficulty: string
  maxDepth: number
  highlights: string[]
  bestSeason: string
}

interface EquipmentRecommendation {
  category: string
  items: string[]
  priority: 'essential' | 'recommended' | 'optional'
  reason: string
}

interface ChecklistItem {
  category: string
  items: string[]
}

export async function getAIDiveSiteRecommendations(
  request: AIRecommendationRequest
): Promise<DiveSiteRecommendation[]> {
  const prompt = `Como experto en buceo, recomienda los mejores sitios de buceo en ${request.destination} para un buceador con las siguientes características:
- Tipo de buceo deseado: ${request.diveType}
${request.certificationLevel ? `- Nivel de certificación: ${request.certificationLevel}` : ''}
${request.totalDives ? `- Número total de buceos: ${request.totalDives}` : ''}
${request.preferences ? `- Preferencias adicionales: ${request.preferences}` : ''}

Proporciona 3-5 recomendaciones de sitios de buceo con:
1. Nombre del sitio
2. Descripción breve
3. Nivel de dificultad
4. Profundidad máxima
5. Puntos destacados (vida marina, características especiales)
6. Mejor temporada para bucear

Responde en formato JSON como un array de objetos con las propiedades: name, description, difficulty, maxDepth, highlights (array), bestSeason.`

  try {
    const response = await axios.post(
      'https://api.openai.com/v1/chat/completions',
      {
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: 'Eres un instructor de buceo experimentado y consultor de viajes de buceo. Proporcionas recomendaciones precisas y seguras basadas en las capacidades del buceador.',
          },
          {
            role: 'user',
            content: prompt,
          },
        ],
        temperature: 0.7,
        max_tokens: 1500,
      },
      {
        headers: {
          'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
          'Content-Type': 'application/json',
        },
      }
    )

    const content = response.data.choices[0].message.content
    // Try to extract JSON from the response
    const jsonMatch = content.match(/\[[\s\S]*\]/)
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0])
    }
    return []
  } catch (error) {
    console.error('Error getting AI recommendations:', error)
    return []
  }
}

export async function getAIEquipmentRecommendations(
  request: AIRecommendationRequest
): Promise<EquipmentRecommendation[]> {
  const prompt = `Como experto en equipo de buceo, recomienda el equipo necesario para:
- Destino: ${request.destination}
- Tipo de buceo: ${request.diveType}
${request.certificationLevel ? `- Nivel de certificación: ${request.certificationLevel}` : ''}

Categoriza el equipo en:
1. Esencial (absolutamente necesario para seguridad)
2. Recomendado (mejora la experiencia/seguridad)
3. Opcional (nice-to-have)

Para cada categoría de equipo, proporciona:
- Categoría (ej: "Protección térmica", "Flotabilidad", "Navegación")
- Items específicos
- Nivel de prioridad
- Razón/justificación

Responde en formato JSON como un array de objetos con: category, items (array), priority, reason.`

  try {
    const response = await axios.post(
      'https://api.openai.com/v1/chat/completions',
      {
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: 'Eres un experto en equipo de buceo con conocimiento profundo de requisitos de seguridad y mejores prácticas.',
          },
          {
            role: 'user',
            content: prompt,
          },
        ],
        temperature: 0.7,
        max_tokens: 1000,
      },
      {
        headers: {
          'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
          'Content-Type': 'application/json',
        },
      }
    )

    const content = response.data.choices[0].message.content
    const jsonMatch = content.match(/\[[\s\S]*\]/)
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0])
    }
    return []
  } catch (error) {
    console.error('Error getting equipment recommendations:', error)
    return []
  }
}

export async function generateDiveChecklist(
  request: AIRecommendationRequest
): Promise<ChecklistItem[]> {
  const prompt = `Genera un checklist detallado de preparación para un viaje de buceo con las siguientes características:
- Destino: ${request.destination}
- Tipo de buceo: ${request.diveType}

El checklist debe incluir categorías como:
- Documentación
- Equipo personal
- Salud y medicamentos
- Logística
- Seguridad
- Pre-buceo

Para cada categoría, lista items específicos a verificar.

Responde en formato JSON como un array de objetos con: category, items (array de strings).`

  try {
    const response = await axios.post(
      'https://api.openai.com/v1/chat/completions',
      {
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: 'Eres un instructor de buceo profesional que ayuda a buceadores a prepararse exhaustivamente para sus viajes.',
          },
          {
            role: 'user',
            content: prompt,
          },
        ],
        temperature: 0.7,
        max_tokens: 1000,
      },
      {
        headers: {
          'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
          'Content-Type': 'application/json',
        },
      }
    )

    const content = response.data.choices[0].message.content
    const jsonMatch = content.match(/\[[\s\S]*\]/)
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0])
    }
    return []
  } catch (error) {
    console.error('Error generating checklist:', error)
    return []
  }
}
