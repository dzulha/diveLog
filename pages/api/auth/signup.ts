import { NextApiRequest, NextApiResponse } from 'next'
import { hash } from 'bcryptjs'
import { prisma } from '@/lib/prisma'
import { z } from 'zod'

const signupSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  name: z.string().min(2).optional(),
  certificationLevel: z.string().optional(),
  certificationNumber: z.string().optional(),
})

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' })
  }

  try {
    const body = signupSchema.parse(req.body)

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email: body.email },
    })

    if (existingUser) {
      return res.status(400).json({ message: 'El usuario ya existe' })
    }

    // Hash password
    const hashedPassword = await hash(body.password, 12)

    // Create user
    const user = await prisma.user.create({
      data: {
        email: body.email,
        password: hashedPassword,
        name: body.name,
        certificationLevel: body.certificationLevel,
        certificationNumber: body.certificationNumber,
      },
    })

    // Create default preferences
    await prisma.userPreferences.create({
      data: {
        userId: user.id,
      },
    })

    return res.status(201).json({
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
      },
    })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ message: 'Datos inválidos', errors: error.errors })
    }

    console.error('Signup error:', error)
    return res.status(500).json({ message: 'Error interno del servidor' })
  }
}
