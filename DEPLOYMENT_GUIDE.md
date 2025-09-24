# 🚀 Guia de Deployment - Gerenciador de Leads

## 1. 🥇 VERCEL (Recomendado)

### Por que escolher Vercel:
- ✅ Criado pela equipe do Next.js
- ✅ Deploy automático via Git
- ✅ SSL gratuito
- ✅ CDN global
- ✅ Banco PostgreSQL incluído
- ✅ Zero configuração

### Passos para deploy:

1. **Instalar Vercel CLI:**
```bash
npm i -g vercel
```

2. **Fazer login:**
```bash
vercel login
```

3. **Deploy:**
```bash
vercel
```

4. **Configurar variáveis de ambiente no dashboard:**
- `NEXTAUTH_URL` = https://seu-app.vercel.app
- `NEXTAUTH_SECRET` = sua-chave-secreta
- `DATABASE_URL` = postgresql://...

5. **Configurar banco PostgreSQL:**
- No dashboard Vercel, vá em Storage
- Crie um banco PostgreSQL
- Copie a string de conexão

---

## 2. 🥈 RAILWAY

### Por que escolher Railway:
- ✅ Deploy via Git
- ✅ PostgreSQL incluído
- ✅ Muito simples
- ✅ Preço acessível

### Passos para deploy:

1. **Acesse:** https://railway.app
2. **Conecte seu repositório GitHub**
3. **Adicione banco PostgreSQL**
4. **Configure variáveis de ambiente:**
- `NEXTAUTH_URL` = https://seu-app.railway.app
- `NEXTAUTH_SECRET` = sua-chave-secreta
- `DATABASE_URL` = postgresql://...

---

## 3. 🥉 RENDER

### Por que escolher Render:
- ✅ Deploy via Git
- ✅ PostgreSQL incluído
- ✅ SSL automático
- ✅ Plano gratuito disponível

### Passos para deploy:

1. **Acesse:** https://render.com
2. **Conecte seu repositório GitHub**
3. **Crie um Web Service**
4. **Adicione banco PostgreSQL**
5. **Configure variáveis de ambiente**

---

## 4. 🐳 DOCKER (Para VPS/Servidor próprio)

### Configuração Docker:

1. **Criar Dockerfile:**
```dockerfile
FROM node:18-alpine AS base

# Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm ci

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

RUN npm run build

# Production image, copy all the files and run next
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public

# Set the correct permission for prerender cache
RUN mkdir .next
RUN chown nextjs:nodejs .next

# Automatically leverage output traces to reduce image size
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000

CMD ["node", "server.js"]
```

2. **Criar docker-compose.yml:**
```yaml
version: '3.8'
services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - NEXTAUTH_URL=http://localhost:3000
      - NEXTAUTH_SECRET=sua-chave-secreta
      - DATABASE_URL=postgresql://user:password@db:5432/leads
    depends_on:
      - db

  db:
    image: postgres:15
    environment:
      - POSTGRES_DB=leads
      - POSTGRES_USER=user
      - POSTGRES_PASSWORD=password
    volumes:
      - postgres_data:/var/lib/postgresql/data
    ports:
      - "5432:5432"

volumes:
  postgres_data:
```

3. **Deploy:**
```bash
docker-compose up -d
```

---

## 5. 🌐 VPS/Servidor Próprio

### Opções de VPS:
- **DigitalOcean** - $5/mês
- **Linode** - $5/mês
- **Vultr** - $3.50/mês
- **AWS EC2** - $3.50/mês

### Configuração no servidor:

1. **Instalar Node.js:**
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

2. **Instalar PostgreSQL:**
```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
```

3. **Clonar e configurar app:**
```bash
git clone https://github.com/seu-usuario/lead-manager.git
cd lead-manager
npm install
npm run build
```

4. **Usar PM2 para gerenciar processo:**
```bash
npm install -g pm2
pm2 start npm --name "lead-manager" -- start
pm2 startup
pm2 save
```

---

## 📋 Checklist de Deploy

### Antes do deploy:
- [ ] Testar aplicação localmente
- [ ] Configurar variáveis de ambiente
- [ ] Atualizar DATABASE_URL para produção
- [ ] Configurar domínio (se necessário)
- [ ] Testar autenticação

### Variáveis de ambiente necessárias:
```env
NEXTAUTH_URL=https://seu-app.vercel.app
NEXTAUTH_SECRET=sua-chave-secreta-super-forte
DATABASE_URL=postgresql://user:password@host:port/database
```

### Comandos úteis:
```bash
# Build para produção
npm run build

# Testar build localmente
npm start

# Verificar se está tudo ok
npm run lint
```

---

## 🎯 Recomendação Final

**Para começar:** Use **Vercel** - é a opção mais simples e eficiente para aplicações Next.js.

**Para produção:** Use **Railway** ou **Render** - oferecem mais controle e recursos.

**Para aprendizado:** Use **Docker** + **VPS** - te dá controle total e conhecimento profundo.

---

## 🔧 Próximos Passos

1. Escolha uma plataforma
2. Configure o repositório Git
3. Configure as variáveis de ambiente
4. Faça o deploy
5. Teste a aplicação
6. Configure domínio personalizado (opcional)

Boa sorte com seu deploy! 🚀
