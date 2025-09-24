import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/db'
import { leadSchema } from '@/lib/validations/lead'

export async function POST(request: Request) {
  try {
    const session = await auth()
    
    if (!session?.user?.id) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
    }

    const formData = await request.formData()
    const file = formData.get('file') as File

    if (!file) {
      return NextResponse.json({ message: 'No file uploaded' }, { status: 400 })
    }

    const fileContent = await file.text()
    const lines = fileContent.split('\n').filter((line) => line.trim() !== '')

    if (lines.length < 2) {
      return NextResponse.json({ message: 'CSV file is empty or malformed' }, { status: 400 })
    }

    const headers = lines[0].replace(/"/g, '').split(';')
    const importedLeads = []

    for (let i = 1; i < lines.length; i++) {
      const values = lines[i].replace(/"/g, '').split(';')
      if (values.length !== headers.length) continue

      const leadData: { [key: string]: string } = {}
      headers.forEach((header, index) => {
        leadData[header] = values[index]
      })

      try {
        const validatedData = leadSchema.parse({
          nome: leadData.nome,
          celular: leadData.celular,
          email: leadData.email,
          produto: leadData.produto || undefined,
          fonte: leadData.fonte || undefined,
          assessoria: leadData.assessoria || undefined,
          status: leadData.status || 'Prospecção',
          observacao: leadData.observacao || undefined,
        })

        importedLeads.push({
          ...validatedData,
          userId: session.user.id,
          dataProspec: leadData.dataProspec ? new Date(leadData.dataProspec) : new Date(),
        })
      } catch (validationError) {
        console.warn(`Skipping invalid lead data: ${JSON.stringify(leadData)}`, validationError)
      }
    }

    if (importedLeads.length > 0) {
      await prisma.lead.createMany({
        data: importedLeads,
        skipDuplicates: true,
      })
      return NextResponse.json({ message: `${importedLeads.length} leads imported successfully!` }, { status: 200 })
    } else {
      return NextResponse.json({ message: 'No valid leads found in the file for import.' }, { status: 400 })
    }
  } catch (error) {
    console.error('Error importing leads:', error)
    return NextResponse.json({ message: 'Failed to import leads' }, { status: 500 })
  }
}