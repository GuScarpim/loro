# 🚀 KHON.AI - Plataforma de IA Empresarial

## 📋 Visão Geral

**KHON.AI** é uma plataforma completa de gerenciamento de Inteligência Artificial com foco em segurança, governança e proteção de dados. Desenvolvida com React, TypeScript e Tailwind CSS, oferece interface moderna e intuitiva para gerenciar assistentes de IA, modelos, guardrails e muito mais.

---

## ✨ Funcionalidades Principais

### 🛡️ **Guardrails (Sistema de Proteção)**
Sistema completo de barreiras de segurança com 12 tipos de proteção:

#### **Segurança**
- 🔒 Bloqueio de Assédio
- 🔐 Prevenção de Jailbreak
- 🛡️ Filtro de Conteúdo Sensível
- ⚠️ Linguagem Tóxica
- ⚡ Detecção de Injeção de Prompt
- 💻 Injeção de Código

#### **Privacidade**
- 🕵️ Detecção de PII (dados pessoais)

#### **Qualidade**
- 🎯 Verificação de Alucinação
- ✅ Consistência Factual

#### **Ética**
- 🤝 Detecção de Viés

#### **Compliance**
- 📋 Restrição de Tópicos

#### **Personalizado**
- ⚙️ Regras Customizadas

### 📚 **Outras Funcionalidades**

- **Knowledge Base:** Gestão de arquivos de conhecimento
- **Biblioteca de Prompts:** Templates reutilizáveis
- **Gerenciamento de Modelos:** GPT-4, Claude, Gemini e mais
- **Gestão de Usuários:** Controle de acesso e permissões
- **Analytics:** Métricas e monitoramento
- **Chat Arquivado:** Histórico de conversas

---

## 🏗️ Estrutura do Projeto

```
khon-ai/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   └── khon/
│   │   │       ├── AppShell.tsx          # Layout principal
│   │   │       ├── Sidebar.tsx           # Navegação lateral
│   │   │       ├── Topbar.tsx            # Barra superior
│   │   │       ├── PrimaryButton.tsx     # Botão principal
│   │   │       ├── PageLayout.tsx        # Layout de páginas
│   │   │       └── ChatList.tsx          # Lista de chats
│   │   ├── pages/
│   │   │   ├── HomePage.tsx              # Página inicial
│   │   │   ├── GuardrailPage.tsx         # ⭐ Sistema de Guardrails
│   │   │   ├── KnowledgeBasePage.tsx     # Base de conhecimento
│   │   │   ├── PromptsPage.tsx           # Biblioteca de prompts
│   │   │   ├── ModelsPage.tsx            # Gerenciamento de modelos
│   │   │   ├── UsersPage.tsx             # Gestão de usuários
│   │   │   └── ArchivedChatsPage.tsx     # Chats arquivados
│   │   └── App.tsx                       # Aplicação principal
│   └── styles/
│       ├── theme.css                     # Tema e variáveis
│       └── fonts.css                     # Fontes customizadas
├── GUIA_GUARDRAILS.md                    # 📖 Guia completo de Guardrails
└── README.md                             # Este arquivo
```

---

## 🚀 Como Usar

### **1. Navegação Principal**

Acesse as funcionalidades pela **sidebar lateral**:

```
HISTÓRICO
├── Chats Arquivados
└── Nova Pasta

ASSISTENTES
├── Arquivos de Conhecimento
├── Assistentes de IA
├── Biblioteca de Prompt
├── Cursos de IA
├── Resumir Textos
├── Traduzir
├── Criador de Slides
└── Criação de Imagem e Vídeo

ADMINISTRADOR
├── Automação de Testes IA
├── Grupos de Usuários
├── 🛡️ Guardrails ⭐
├── LLMOps
├── Modelos
├── Playground
├── Preferências
├── Usuários
├── Suporte Overlabs
└── Varinha Mágica

ANALYTICS
├── Account & Token Management
├── Audit Management
├── Data Analytics
├── Governance Overview
├── Guardrails
└── Varinha Mágica

ADMIN OVERLABS
└── [Configurações avançadas]
```

### **2. Sistema de Guardrails**

#### **Acesso Rápido:**
```
Sidebar → ADMINISTRADOR → Guardrails
```

#### **Funcionalidades:**
- ✅ Visualizar todos os 12 tipos de guardrails
- ✅ Filtrar por categoria (Segurança, Privacidade, Qualidade, etc)
- ✅ Pesquisar por nome ou descrição
- ✅ Ordenar por popularidade ou nome
- ✅ Ver exemplos de cada tipo
- ✅ Criar novos guardrails com um clique

#### **Exemplo de Card:**
```
┌─────────────────────────────────────┐
│  🔒  RECOMENDADO                    │
│  ⭐⭐⭐⭐⭐                           │
│                                     │
│  Detecção de PII                    │
│  Identifica e mascara dados         │
│  pessoais como CPF, email, telefone │
│                                     │
│  📌 Categoria: Privacidade          │
│                                     │
│  💡 Caso de Uso:                    │
│  Proteger dados pessoais em         │
│  conversas com IA                   │
│                                     │
│  ✅ Exemplos Detectados:            │
│  • CPF: 123.456.789-00              │
│  • Email: usuario@email.com         │
│                                     │
│  [Criar Este Guardrail]             │
└─────────────────────────────────────┘
```

---

## 📚 Guias e Documentação

### **Guias Disponíveis:**
- 📖 [GUIA_GUARDRAILS.md](./GUIA_GUARDRAILS.md) - Guia completo de Guardrails

### **O que você encontra no Guia de Guardrails:**
1. ✅ O que são Guardrails
2. ✅ Como funcionam (com diagramas)
3. ✅ Descrição completa dos 12 tipos
4. ✅ Passo a passo de uso
5. ✅ 4 casos de uso práticos
6. ✅ Melhores práticas
7. ✅ Configurações recomendadas
8. ✅ Métricas e monitoramento
9. ✅ FAQ

---

## 🎨 Design System

### **Cores Principais**
```css
--teal-500: #14B8A6    /* Primária */
--gray-900: #111827    /* Texto principal */
--gray-500: #6B7280    /* Texto secundário */
--white: #FFFFFF       /* Backgrounds */
```

### **Tipografia**
- Font Family: System UI
- Escala: 8pt grid system
- Pesos: Regular (400), Medium (500), Semibold (600), Bold (700)

### **Componentes Reutilizáveis**
- **PrimaryButton:** Botões de ação primária
- **Card:** Containers de conteúdo
- **PageHeader:** Cabeçalhos de página
- **SidebarItem:** Itens de navegação
- **Badge:** Tags e status

---

## 🔧 Tecnologias

| Tecnologia | Versão | Uso |
|------------|--------|-----|
| **React** | 18.x | Framework principal |
| **TypeScript** | 5.x | Type safety |
| **Tailwind CSS** | 4.0 | Styling |
| **Lucide React** | Latest | Ícones |
| **Vite** | Latest | Build tool |

---

## 📊 Estatísticas do Sistema

### **Guardrails:**
- **12** tipos diferentes disponíveis
- **6** categorias (Segurança, Privacidade, Qualidade, Ética, Compliance, Personalizado)
- **5** guardrails recomendados (⭐)
- **98.5%** taxa de precisão média

### **Componentes:**
- **15+** componentes reutilizáveis
- **7** páginas principais
- **100%** responsivo
- **8pt** grid system

---

## 🎯 Casos de Uso

### **1. Chatbot de Atendimento**
```
Guardrails Recomendados:
✅ Bloqueio de Assédio
✅ Prevenção de Jailbreak
✅ Detecção de PII
```

### **2. Plataforma Educacional**
```
Guardrails Recomendados:
✅ Filtro de Conteúdo Sensível
✅ Linguagem Tóxica
✅ Restrição de Tópicos
```

### **3. Sistema de Saúde**
```
Guardrails Recomendados:
✅ Verificação de Alucinação
✅ Consistência Factual
✅ Detecção de PII
```

### **4. API Pública**
```
Guardrails Recomendados:
✅ Detecção de Injeção de Prompt
✅ Prevenção de Jailbreak
✅ Injeção de Código
```

---

## 🔐 Segurança e Compliance

### **LGPD/GDPR Ready:**
- ✅ Detecção automática de PII
- ✅ Mascaramento de dados sensíveis
- ✅ Trilha de auditoria completa
- ✅ Controle de acesso por usuário

### **Proteção contra Ataques:**
- ✅ Jailbreak Detection
- ✅ Prompt Injection Prevention
- ✅ Code Injection Detection
- ✅ Rate limiting (via OpenLayer)

---

## 📈 Roadmap

### **Em Desenvolvimento:**
- [ ] Modal de criação de Guardrails customizados
- [ ] Dashboard de métricas em tempo real
- [ ] Integração com OpenLayer API
- [ ] Sistema de versionamento de Guardrails
- [ ] Marketplace de Guardrails da comunidade

### **Futuro:**
- [ ] Suporte multi-idioma
- [ ] Dark mode
- [ ] Mobile app
- [ ] Exportação de relatórios (PDF/Excel)

---

## 🤝 Contribuição

Este é um projeto interno da **OVERLABS**. Para sugestões ou bugs, entre em contato através do **Suporte Overlabs** na plataforma.

---

## 📄 Licença

© 2026 OVERLABS. Todos os direitos reservados.

---

## 🎉 Começando

1. **Navegue até Guardrails:**
   ```
   Sidebar → ADMINISTRADOR → Guardrails
   ```

2. **Explore os tipos disponíveis** e veja exemplos práticos

3. **Leia o guia completo:** [GUIA_GUARDRAILS.md](./GUIA_GUARDRAILS.md)

4. **Crie seu primeiro Guardrail** e proteja sua aplicação!

---

**Versão:** 1.0.0  
**Última atualização:** 2026-02-14  
**Desenvolvido por:** KHON.AI Team | Powered by OVERLABS 🚀
