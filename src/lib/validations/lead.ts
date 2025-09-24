import { z } from 'zod'

export const leadSchema = z.object({
  nome: z.string().min(2, 'Nome deve ter pelo menos 2 caracteres'),
  celular: z.string().regex(/^\(\d{2}\)\s\d{4,5}-\d{4}$/, 'Formato de celular inválido. Use (99) 99999-9999'),
  email: z.string().email('E-mail inválido'),
  produto: z.string().optional(),
  fonte: z.string().optional(),
  assessoria: z.string().optional(),
  status: z.string().default('Prospecção'),
  observacao: z.string().optional()
})

export const leadFiltersSchema = z.object({
  search: z.string().optional(),
  status: z.string().optional(),
  dateFrom: z.string().optional(),
  dateTo: z.string().optional(),
  sortBy: z.enum(['dataProspec', 'nome', 'status']).optional(),
  sortOrder: z.enum(['asc', 'desc']).optional()
})

export type LeadFormData = z.infer<typeof leadSchema>
export type LeadFiltersData = z.infer<typeof leadFiltersSchema>
