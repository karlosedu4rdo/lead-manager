import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/db'

export async function GET() {
  try {
    const session = await auth()
    
    if (!session?.user?.id) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
    }

    const leads = await prisma.lead.findMany({
      where: {
        userId: session.user.id
      },
      orderBy: {
        dataProspec: 'desc',
      },
    })

    if (leads.length === 0) {
      return NextResponse.json({ message: 'No leads to export' }, { status: 404 })
    }

    const headers = ['id', 'nome', 'celular', 'email', 'produto', 'fonte', 'assessoria', 'status', 'observacao', 'dataProspec']
    const csvContent =
      headers.join(';') +
      '\n' +
      leads
        .map((lead) =>
          headers
            .map((header) => {
              const value = lead[header as keyof typeof lead]
              if (value instanceof Date) {
                return `"${value.toLocaleDateString('pt-BR')}"`
              }
              return `"${value || ''}"`
            })
            .join(';')
        )
        .join('\n')

    return new NextResponse(csvContent, {
      status: 200,
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': 'attachment; filename="leads_exportados.csv"',
      },
    })
  } catch (error) {
    console.error('Error exporting leads:', error)
    return NextResponse.json({ message: 'Failed to export leads' }, { status: 500 })
  }
}