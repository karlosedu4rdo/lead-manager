import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/db'
import { leadSchema, leadFiltersSchema } from '@/lib/validations/lead'

export async function GET(request: NextRequest) {
  try {
    const session = await auth()
    
    if (!session?.user?.id) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const filters = {
      search: searchParams.get('search') || undefined,
      status: searchParams.get('status') || undefined,
      dateFrom: searchParams.get('dateFrom') || undefined,
      dateTo: searchParams.get('dateTo') || undefined,
      sortBy: searchParams.get('sortBy') as 'dataProspec' | 'nome' | 'status' || 'dataProspec',
      sortOrder: searchParams.get('sortOrder') as 'asc' | 'desc' || 'desc'
    }

    const validatedFilters = leadFiltersSchema.parse(filters)

    const where: any = {
      userId: session.user.id
    }

    if (validatedFilters.search) {
      where.OR = [
        { nome: { contains: validatedFilters.search, mode: 'insensitive' } },
        { email: { contains: validatedFilters.search, mode: 'insensitive' } },
        { celular: { contains: validatedFilters.search, mode: 'insensitive' } }
      ]
    }

    if (validatedFilters.status) {
      where.status = validatedFilters.status
    }

    if (validatedFilters.dateFrom || validatedFilters.dateTo) {
      where.dataProspec = {}
      if (validatedFilters.dateFrom) {
        where.dataProspec.gte = new Date(validatedFilters.dateFrom)
      }
      if (validatedFilters.dateTo) {
        where.dataProspec.lte = new Date(validatedFilters.dateTo)
      }
    }

    const leads = await prisma.lead.findMany({
      where,
      orderBy: {
        [validatedFilters.sortBy]: validatedFilters.sortOrder
      }
    })

    return NextResponse.json(leads)
  } catch (error) {
    console.error('Error fetching leads:', error)
    return NextResponse.json(
      { error: 'Failed to fetch leads' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth()
    
    if (!session?.user?.id) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const validatedData = leadSchema.parse(body)

    const lead = await prisma.lead.create({
      data: {
        ...validatedData,
        userId: session.user.id
      }
    })

    return NextResponse.json(lead, { status: 201 })
  } catch (error) {
    console.error('Error creating lead:', error)
    if (error instanceof Error && error.name === 'ZodError') {
      return NextResponse.json(
        { error: 'Validation error', details: error.message },
        { status: 400 }
      )
    }
    return NextResponse.json(
      { error: 'Failed to create lead' },
      { status: 500 }
    )
  }
}