#!/bin/bash

# 🚀 Script de Deploy - Gerenciador de Leads
# Escolha uma opção de deploy

echo "🚀 Escolha sua opção de deploy:"
echo "1) Vercel (Recomendado)"
echo "2) Railway"
echo "3) Render"
echo "4) Docker Local"
echo "5) Docker + VPS"

read -p "Digite sua opção (1-5): " choice

case $choice in
  1)
    echo "📦 Deploy no Vercel..."
    echo "1. Instale o Vercel CLI: npm i -g vercel"
    echo "2. Execute: vercel login"
    echo "3. Execute: vercel"
    echo "4. Configure as variáveis de ambiente no dashboard"
    ;;
  2)
    echo "🚂 Deploy no Railway..."
    echo "1. Acesse: https://railway.app"
    echo "2. Conecte seu repositório GitHub"
    echo "3. Adicione banco PostgreSQL"
    echo "4. Configure as variáveis de ambiente"
    ;;
  3)
    echo "🎨 Deploy no Render..."
    echo "1. Acesse: https://render.com"
    echo "2. Conecte seu repositório GitHub"
    echo "3. Crie um Web Service"
    echo "4. Adicione banco PostgreSQL"
    echo "5. Configure as variáveis de ambiente"
    ;;
  4)
    echo "🐳 Deploy com Docker Local..."
    echo "Construindo e executando com Docker..."
    docker-compose up --build -d
    echo "✅ Aplicação rodando em http://localhost:3000"
    ;;
  5)
    echo "🌐 Deploy com Docker + VPS..."
    echo "1. Configure seu VPS"
    echo "2. Instale Docker e Docker Compose"
    echo "3. Clone o repositório"
    echo "4. Execute: docker-compose up -d"
    ;;
  *)
    echo "❌ Opção inválida"
    ;;
esac

echo ""
echo "📋 Variáveis de ambiente necessárias:"
echo "NEXTAUTH_URL=https://seu-app.vercel.app"
echo "NEXTAUTH_SECRET=sua-chave-secreta-super-forte"
echo "DATABASE_URL=postgresql://user:password@host:port/database"
echo ""
echo "🎯 Boa sorte com seu deploy!"
