'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { leadSchema, type LeadFormData } from '@/lib/validations/lead'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { LEAD_STATUS_OPTIONS, PRODUTO_OPTIONS, FONTE_OPTIONS, ASSESSORIA_OPTIONS } from '@/types/lead'
import { Plus, User, Phone, Mail, Package, Globe, Building, FileText, AlertCircle } from 'lucide-react'

interface LeadFormProps {
  onSubmit: (data: LeadFormData) => Promise<void>
  isLoading?: boolean
}

export function LeadForm({ onSubmit, isLoading = false }: LeadFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch
  } = useForm<LeadFormData>({
    resolver: zodResolver(leadSchema),
    defaultValues: {
      status: 'Prospecção'
    }
  })

  const handleFormSubmit = async (data: LeadFormData) => {
    setIsSubmitting(true)
    try {
      await onSubmit(data)
      reset()
    } catch (error) {
      console.error('Error submitting form:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 p-8 shadow-2xl">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-purple-600 to-cyan-500 rounded-full mb-4">
            <Plus className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-2">Cadastrar Novo Lead</h2>
          <p className="text-gray-300">Preencha as informações do lead abaixo</p>
        </div>

        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
          {/* Nome */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-medium text-white">
              <User className="w-4 h-4" />
              Nome Completo
            </label>
            <Input
              {...register('nome')}
              placeholder="Digite o nome completo"
              className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:border-purple-500"
            />
            {errors.nome && (
              <div className="flex items-center gap-2 text-red-400 text-sm">
                <AlertCircle className="w-4 h-4" />
                {errors.nome.message}
              </div>
            )}
          </div>

          {/* Celular e Email */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-medium text-white">
                <Phone className="w-4 h-4" />
                Celular
              </label>
              <Input
                {...register('celular')}
                placeholder="(99) 99999-9999"
                className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:border-purple-500"
              />
              {errors.celular && (
                <div className="flex items-center gap-2 text-red-400 text-sm">
                  <AlertCircle className="w-4 h-4" />
                  {errors.celular.message}
                </div>
              )}
            </div>

            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-medium text-white">
                <Mail className="w-4 h-4" />
                E-mail
              </label>
              <Input
                {...register('email')}
                type="email"
                placeholder="exemplo@dominio.com"
                className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:border-purple-500"
              />
              {errors.email && (
                <div className="flex items-center gap-2 text-red-400 text-sm">
                  <AlertCircle className="w-4 h-4" />
                  {errors.email.message}
                </div>
              )}
            </div>
          </div>

          {/* Produto e Fonte */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-medium text-white">
                <Package className="w-4 h-4" />
                Produto
              </label>
              <Select
                {...register('produto')}
                className="bg-white/10 border-white/20 text-white focus:border-purple-500"
              >
                <option value="">-- Selecione --</option>
                {PRODUTO_OPTIONS.map((produto) => (
                  <option key={produto} value={produto} className="bg-gray-800">
                    {produto}
                  </option>
                ))}
              </Select>
            </div>

            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-medium text-white">
                <Globe className="w-4 h-4" />
                Fonte
              </label>
              <Select
                {...register('fonte')}
                className="bg-white/10 border-white/20 text-white focus:border-purple-500"
              >
                <option value="">-- Selecione --</option>
                {FONTE_OPTIONS.map((fonte) => (
                  <option key={fonte} value={fonte} className="bg-gray-800">
                    {fonte}
                  </option>
                ))}
              </Select>
            </div>
          </div>

          {/* Assessoria e Status */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-sm font-medium text-white">
                <Building className="w-4 h-4" />
                Assessoria
              </label>
              <Select
                {...register('assessoria')}
                className="bg-white/10 border-white/20 text-white focus:border-purple-500"
              >
                <option value="">-- Selecione --</option>
                {ASSESSORIA_OPTIONS.map((assessoria) => (
                  <option key={assessoria} value={assessoria} className="bg-gray-800">
                    {assessoria}
                  </option>
                ))}
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-white">Status</label>
              <Select
                {...register('status')}
                className="bg-white/10 border-white/20 text-white focus:border-purple-500"
              >
                {LEAD_STATUS_OPTIONS.map((status) => (
                  <option key={status} value={status} className="bg-gray-800">
                    {status}
                  </option>
                ))}
              </Select>
            </div>
          </div>

          {/* Observação */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-medium text-white">
              <FileText className="w-4 h-4" />
              Observação
            </label>
            <Textarea
              {...register('observacao')}
              placeholder="Digite observações adicionais..."
              rows={4}
              className="bg-white/10 border-white/20 text-white placeholder:text-gray-400 focus:border-purple-500"
            />
          </div>

          {/* Botão de Submit */}
          <Button
            type="submit"
            disabled={isSubmitting || isLoading}
            className="w-full h-12 text-lg font-semibold"
          >
            {isSubmitting ? 'Cadastrando...' : 'Cadastrar Lead'}
          </Button>
        </form>
      </div>
    </div>
  )
}
