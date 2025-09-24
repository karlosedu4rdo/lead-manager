'use client'

import { useState, useEffect } from 'react'
import { Lead, LeadFilters } from '@/types/lead'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { 
  Search, 
  Filter, 
  Download, 
  Upload, 
  Trash2, 
  Edit, 
  Calendar,
  User,
  Phone,
  Mail,
  Package,
  Globe,
  Building,
  FileText
} from 'lucide-react'

interface LeadsTableProps {
  leads: Lead[]
  onDelete: (id: string) => Promise<void>
  onExport: () => Promise<void>
  onImport: (file: File) => Promise<void>
  isLoading?: boolean
}

export function LeadsTable({ leads, onDelete, onExport, onImport, isLoading = false }: LeadsTableProps) {
  const [filters, setFilters] = useState<LeadFilters>({
    search: '',
    status: '',
    dateFrom: '',
    dateTo: '',
    sortBy: 'dataProspec',
    sortOrder: 'desc'
  })
  const [filteredLeads, setFilteredLeads] = useState<Lead[]>(leads)

  useEffect(() => {
    let filtered = [...leads]

    // Aplicar filtro de busca
    if (filters.search) {
      const searchLower = filters.search.toLowerCase()
      filtered = filtered.filter(lead =>
        lead.nome.toLowerCase().includes(searchLower) ||
        lead.email.toLowerCase().includes(searchLower) ||
        lead.celular.includes(searchLower)
      )
    }

    // Aplicar filtro de status
    if (filters.status) {
      filtered = filtered.filter(lead => lead.status === filters.status)
    }

    // Aplicar filtro de data
    if (filters.dateFrom) {
      filtered = filtered.filter(lead => 
        new Date(lead.dataProspec) >= new Date(filters.dateFrom!)
      )
    }

    if (filters.dateTo) {
      filtered = filtered.filter(lead => 
        new Date(lead.dataProspec) <= new Date(filters.dateTo!)
      )
    }

    // Aplicar ordenação
    filtered.sort((a, b) => {
      const aValue = a[filters.sortBy!]
      const bValue = b[filters.sortBy!]
      
      if (filters.sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1
      } else {
        return aValue < bValue ? 1 : -1
      }
    })

    setFilteredLeads(filtered)
  }, [leads, filters])

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      onImport(file)
    }
  }

  const getStatusColor = (status: string) => {
    const colors = {
      'Prospecção': 'bg-blue-100 text-blue-800',
      'Em conversa': 'bg-yellow-100 text-yellow-800',
      'Visita Agendada': 'bg-purple-100 text-purple-800',
      'Falta documentação': 'bg-orange-100 text-orange-800',
      'Fechada': 'bg-green-100 text-green-800'
    }
    return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-800'
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">Leads Cadastrados</h2>
          <p className="text-gray-300">{filteredLeads.length} leads encontrados</p>
        </div>
        
        <div className="flex gap-2">
          <Button
            onClick={onExport}
            variant="outline"
            className="bg-white/10 border-white/20 text-white hover:bg-white/20"
          >
            <Download className="w-4 h-4 mr-2" />
            Exportar CSV
          </Button>
          
          <label className="cursor-pointer">
            <Button
              variant="outline"
              className="bg-white/10 border-white/20 text-white hover:bg-white/20"
              asChild
            >
              <span>
                <Upload className="w-4 h-4 mr-2" />
                Importar CSV
              </span>
            </Button>
            <input
              type="file"
              accept=".csv"
              onChange={handleFileUpload}
              className="hidden"
            />
          </label>
        </div>
      </div>

      {/* Filtros */}
      <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-6">
        <div className="flex items-center gap-2 mb-4">
          <Filter className="w-5 h-5 text-white" />
          <h3 className="text-lg font-semibold text-white">Filtros</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-white">Buscar</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Nome, email ou celular..."
                value={filters.search}
                onChange={(e) => setFilters(prev => ({ ...prev, search: e.target.value }))}
                className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-gray-400"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-white">Status</label>
            <Select
              value={filters.status}
              onChange={(e) => setFilters(prev => ({ ...prev, status: e.target.value }))}
              className="bg-white/10 border-white/20 text-white"
            >
              <option value="">Todos os status</option>
              <option value="Prospecção">Prospecção</option>
              <option value="Em conversa">Em conversa</option>
              <option value="Visita Agendada">Visita Agendada</option>
              <option value="Falta documentação">Falta documentação</option>
              <option value="Fechada">Fechada</option>
            </Select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-white">Data Inicial</label>
            <Input
              type="date"
              value={filters.dateFrom}
              onChange={(e) => setFilters(prev => ({ ...prev, dateFrom: e.target.value }))}
              className="bg-white/10 border-white/20 text-white"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-white">Data Final</label>
            <Input
              type="date"
              value={filters.dateTo}
              onChange={(e) => setFilters(prev => ({ ...prev, dateTo: e.target.value }))}
              className="bg-white/10 border-white/20 text-white"
            />
          </div>
        </div>
      </div>

      {/* Tabela */}
      <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-white/10">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-medium text-white">Nome</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-white">Contato</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-white">Produto</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-white">Fonte</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-white">Status</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-white">Data</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-white">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {isLoading ? (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-gray-400">
                    Carregando leads...
                  </td>
                </tr>
              ) : filteredLeads.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-gray-400">
                    Nenhum lead encontrado
                  </td>
                </tr>
              ) : (
                filteredLeads.map((lead) => (
                  <tr key={lead.id} className="hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-cyan-500 rounded-full flex items-center justify-center">
                          <User className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <div className="font-medium text-white">{lead.nome}</div>
                          {lead.observacao && (
                            <div className="text-sm text-gray-400 truncate max-w-xs">
                              {lead.observacao}
                            </div>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-sm text-gray-300">
                          <Phone className="w-4 h-4" />
                          {lead.celular}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-300">
                          <Mail className="w-4 h-4" />
                          {lead.email}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-sm text-gray-300">
                        <Package className="w-4 h-4" />
                        {lead.produto || 'N/A'}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-sm text-gray-300">
                        <Globe className="w-4 h-4" />
                        {lead.fonte || 'N/A'}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(lead.status)}`}>
                        {lead.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-sm text-gray-300">
                        <Calendar className="w-4 h-4" />
                        {new Date(lead.dataProspec).toLocaleDateString('pt-BR')}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          className="bg-white/10 border-white/20 text-white hover:bg-white/20"
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => onDelete(lead.id)}
                          className="bg-red-500/20 border-red-500/20 text-red-400 hover:bg-red-500/30"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
