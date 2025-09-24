# Gerenciador de Leads

Sistema moderno para gerenciamento de leads desenvolvido com Next.js 15, TypeScript, PostgreSQL e Prisma.

## 🚀 Funcionalidades

- ✅ Cadastro de leads com validação completa
- ✅ Listagem e filtros avançados
- ✅ Importação e exportação CSV
- ✅ Interface moderna e responsiva
- ✅ Banco de dados PostgreSQL
- ✅ Validação com Zod
- ✅ Design system com Tailwind CSS

## 🛠️ Tecnologias

- **Frontend**: Next.js 15, React 18, TypeScript
- **Styling**: Tailwind CSS, Lucide React Icons
- **Backend**: Next.js API Routes
- **Database**: PostgreSQL com Prisma ORM
- **Validation**: Zod
- **Forms**: React Hook Form

## 📋 Pré-requisitos

- Node.js 18+ 
- PostgreSQL 12+
- npm ou yarn

## 🔧 Instalação

1. Clone o repositório:
```bash
git clone <repository-url>
cd lead-manager
```

2. Instale as dependências:
```bash
npm install
```

3. Configure o banco de dados:
```bash
# Crie um arquivo .env na raiz do projeto
DATABASE_URL="postgresql://username:password@localhost:5432/lead_manager?schema=public"
```

4. Configure o Prisma:
```bash
npx prisma generate
npx prisma db push
```

5. Execute o projeto:
```bash
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000) no seu navegador.

## 📊 Estrutura do Banco de Dados

### Tabela: leads
- `id` (String, Primary Key)
- `nome` (String, Required)
- `celular` (String, Required)
- `email` (String, Required)
- `produto` (String, Optional)
- `fonte` (String, Optional)
- `assessoria` (String, Optional)
- `status` (String, Default: 'Prospecção')
- `observacao` (String, Optional)
- `dataProspec` (DateTime, Default: now())
- `createdAt` (DateTime, Default: now())
- `updatedAt` (DateTime, Auto-updated)

## 🎨 Design System

O projeto utiliza um design system moderno com:
- Gradientes purple-to-cyan
- Glass morphism effects
- Animações suaves
- Interface responsiva
- Tema escuro elegante

## 📱 Responsividade

- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Componentes adaptáveis para todas as telas

## 🔒 Validações

- **Nome**: Mínimo 2 caracteres
- **Celular**: Formato (99) 99999-9999
- **Email**: Formato válido de email
- **Campos opcionais**: Produto, Fonte, Assessoria, Observação

## 📈 Funcionalidades Avançadas

### Filtros
- Busca por nome, email ou celular
- Filtro por status
- Filtro por período (data inicial/final)
- Ordenação por data, nome ou status

### Import/Export
- Exportação em CSV com todos os dados
- Importação de arquivos CSV
- Validação de dados na importação
- Tratamento de erros

### Estatísticas
- Total de leads
- Leads por status
- Cards informativos na dashboard

## 🚀 Deploy

### Vercel (Recomendado)
1. Conecte seu repositório ao Vercel
2. Configure as variáveis de ambiente
3. Deploy automático

### Docker
```bash
docker build -t lead-manager .
docker run -p 3000:3000 lead-manager
```

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature
3. Commit suas mudanças
4. Push para a branch
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo LICENSE para mais detalhes.

## 🆘 Suporte

Para suporte, abra uma issue no repositório ou entre em contato.

---

Desenvolvido com ❤️ usando Next.js e TypeScript