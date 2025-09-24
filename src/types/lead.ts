export interface Lead {
  id: string
  nome: string
  celular: string
  email: string
  produto?: string
  fonte?: string
  assessoria?: string
  status: string
  observacao?: string
  dataProspec: Date
  userId: string
  createdAt: Date
  updatedAt: Date
}

export interface CreateLeadData {
  nome: string
  celular: string
  email: string
  produto?: string
  fonte?: string
  assessoria?: string
  status?: string
  observacao?: string
}

export interface UpdateLeadData extends Partial<CreateLeadData> {
  id: string
}

export interface LeadFilters {
  search?: string
  status?: string
  dateFrom?: string
  dateTo?: string
  sortBy?: 'dataProspec' | 'nome' | 'status'
  sortOrder?: 'asc' | 'desc'
}

export const LEAD_STATUS_OPTIONS = [
  'Prospecção',
  'Em conversa',
  'Visita Agendada',
  'Falta documentação',
  'Fechada'
] as const

export const PRODUTO_OPTIONS = [
  'Astro Lapa',
  'Mooca',
  'Outro'
] as const

export const FONTE_OPTIONS = [
  'WhatsApp',
  'PAP',
  'ADS',
  'Landing Page'
] as const

export const ASSESSORIA_OPTIONS = [
  'GPM'
] as const
