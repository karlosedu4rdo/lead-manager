'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { Lead, CreateLeadData } from '@/types/lead'
import { LeadForm } from './LeadForm'
import { LeadsTable } from './LeadsTable'
import Header from './Header'
import { Button } from '@/components/ui/button'
import { Plus, Users, BarChart3 } from 'lucide-react'

export function LeadManager() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [leads, setLeads] = useState<Lead[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<'form' | 'table'>('form')

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login')
    }
  }, [status, router])

  // Carregar leads
  const fetchLeads = async () => {
    try {
      setIsLoading(true)
      const response = await fetch('/api/leads')
      if (response.ok) {
        const data = await response.json()
        setLeads(data)
      }
    } catch (error) {
      console.error('Error fetching leads:', error)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    if (session) {
      fetchLeads()
    }
  }, [session])

  // Criar novo lead
  const handleCreateLead = async (data: CreateLeadData) => {
    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })

      if (response.ok) {
        const newLead = await response.json()
        setLeads(prev => [newLead, ...prev])
        setActiveTab('table')
      } else {
        const error = await response.json()
        throw new Error(error.error || 'Failed to create lead')
      }
    } catch (error) {
      console.error('Error creating lead:', error)
      alert('Erro ao cadastrar lead. Tente novamente.')
    }
  }

  // Deletar lead
  const handleDeleteLead = async (id: string) => {
    if (!confirm('Tem certeza que deseja remover este lead?')) return

    try {
      const response = await fetch(`/api/leads/${id}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        setLeads(prev => prev.filter(lead => lead.id !== id))
      } else {
        throw new Error('Failed to delete lead')
      }
    } catch (error) {
      console.error('Error deleting lead:', error)
      alert('Erro ao remover lead. Tente novamente.')
    }
  }

  // Exportar CSV
  const handleExport = async () => {
    try {
      const response = await fetch('/api/leads/export')
      if (response.ok) {
        const blob = await response.blob()
        const url = window.URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = 'leads_exportados.csv'
        document.body.appendChild(a)
        a.click()
        window.URL.revokeObjectURL(url)
        document.body.removeChild(a)
      } else {
        throw new Error('Failed to export leads')
      }
    } catch (error) {
      console.error('Error exporting leads:', error)
      alert('Erro ao exportar leads. Tente novamente.')
    }
  }

  // Importar CSV
  const handleImport = async (file: File) => {
    try {
      const formData = new FormData()
      formData.append('file', file)

      const response = await fetch('/api/leads/import', {
        method: 'POST',
        body: formData,
      })

      if (response.ok) {
        const result = await response.json()
        alert(`${result.message}`)
        fetchLeads() // Recarregar a lista
      } else {
        const error = await response.json()
        throw new Error(error.error || 'Failed to import leads')
      }
    } catch (error) {
      console.error('Error importing leads:', error)
      alert('Erro ao importar leads. Verifique o formato do arquivo.')
    }
  }

  // Estatísticas básicas
  const stats = {
    total: leads.length,
    prospeccao: leads.filter(l => l.status === 'Prospecção').length,
    emConversa: leads.filter(l => l.status === 'Em conversa').length,
    fechada: leads.filter(l => l.status === 'Fechada').length,
  }

  if (status === 'loading' || isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500 mx-auto mb-4"></div>
          <p className="text-white">Carregando...</p>
        </div>
      </div>
    )
  }

  if (!session) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Header />

      {/* Stats Cards */}
      {activeTab === 'table' && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-300">Total de Leads</p>
                  <p className="text-2xl font-bold text-white">{stats.total}</p>
                </div>
                <BarChart3 className="w-8 h-8 text-purple-400" />
              </div>
            </div>
            
            <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-300">Prospecção</p>
                  <p className="text-2xl font-bold text-white">{stats.prospeccao}</p>
                </div>
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-bold">P</span>
                </div>
              </div>
            </div>
            
            <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-300">Em Conversa</p>
                  <p className="text-2xl font-bold text-white">{stats.emConversa}</p>
                </div>
                <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-bold">C</span>
                </div>
              </div>
            </div>
            
            <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-300">Fechadas</p>
                  <p className="text-2xl font-bold text-white">{stats.fechada}</p>
                </div>
                <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-bold">F</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex gap-3 mb-6">
          <Button
            onClick={() => setActiveTab('form')}
            variant={activeTab === 'form' ? 'default' : 'outline'}
            className={activeTab === 'form' ? '' : 'bg-white/10 border-white/20 text-white hover:bg-white/20'}
          >
            <Plus className="w-4 h-4 mr-2" />
            Novo Lead
          </Button>
          <Button
            onClick={() => setActiveTab('table')}
            variant={activeTab === 'table' ? 'default' : 'outline'}
            className={activeTab === 'table' ? '' : 'bg-white/10 border-white/20 text-white hover:bg-white/20'}
          >
            <Users className="w-4 h-4 mr-2" />
            Ver Leads
          </Button>
        </div>

        {activeTab === 'form' ? (
          <LeadForm onSubmit={handleCreateLead} isLoading={isLoading} />
        ) : (
          <LeadsTable
            leads={leads}
            onDelete={handleDeleteLead}
            onExport={handleExport}
            onImport={handleImport}
            isLoading={isLoading}
          />
        )}
      </main>
    </div>
  )
}