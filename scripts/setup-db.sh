#!/bin/bash

echo "🚀 Configurando banco de dados para o Gerenciador de Leads..."

# Verificar se o PostgreSQL está rodando
if ! pg_isready -q; then
    echo "❌ PostgreSQL não está rodando. Por favor, inicie o PostgreSQL primeiro."
    exit 1
fi

# Criar banco de dados se não existir
echo "📊 Criando banco de dados..."
createdb lead_manager 2>/dev/null || echo "Banco de dados já existe ou erro na criação"

# Executar migrações do Prisma
echo "🔄 Executando migrações..."
npx prisma db push

# Gerar cliente Prisma
echo "⚙️ Gerando cliente Prisma..."
npx prisma generate

echo "✅ Configuração do banco de dados concluída!"
echo ""
echo "📝 Próximos passos:"
echo "1. Configure a variável DATABASE_URL no arquivo .env"
echo "2. Execute 'npm run dev' para iniciar o servidor"
echo "3. Acesse http://localhost:3000 no seu navegador"
