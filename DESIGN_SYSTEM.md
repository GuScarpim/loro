# KHON.AI Design System

Sistema de design e componentes reutilizáveis para o produto KHON.AI.

## 📐 Fundamentos

### Grid System
- **Base**: 8pt grid system (8, 16, 24, 32, 40, 48...)
- Todos os espaçamentos, tamanhos e dimensões devem ser múltiplos de 8

### Cores

#### Primárias
- **Teal (Principal)**: `#14B8A6` (teal-500)
  - Botões primários, destaques, estados ativos
  - Hover: `#0D9488` (teal-600)
  - Active: `#0F766E` (teal-700)

#### Neutros
- **Cinza 50**: `#F9FAFB` - Backgrounds sutis
- **Cinza 100**: `#F3F4F6` - Backgrounds de elementos
- **Cinza 200**: `#E5E7EB` - Bordas
- **Cinza 400**: `#9CA3AF` - Placeholders
- **Cinza 500**: `#6B7280` - Texto secundário
- **Cinza 700**: `#374151` - Texto padrão
- **Cinza 900**: `#111827` - Texto principal

#### Semânticas
- **Branco**: `#FFFFFF` - Background principal
- **Azul**: `#3B82F6` - Ícones informativos
- **Amarelo**: `#F59E0B` - Favoritos/estrelas

### Tipografia

#### Hierarquia
- **H1**: 24px (1.5rem), font-weight: 600
- **H2**: 20px (1.25rem), font-weight: 600
- **H3**: 18px (1.125rem), font-weight: 600
- **Body**: 14px (0.875rem), font-weight: 400
- **Small**: 12px (0.75rem), font-weight: 400
- **Tiny**: 10px (0.625rem), font-weight: 500

#### Weights
- **Normal**: 400
- **Medium**: 500
- **Semibold**: 600

### Border Radius
- **Pequeno**: 8px - Tags, badges
- **Médio**: 12px - Inputs, cards pequenos
- **Grande**: 16px - Cards principais
- **Pill**: 9999px - Pills, avatares

### Sombras
- **Mínima**: `shadow-sm` - Hover states
- **Padrão**: `shadow` - Cards, inputs focados
- **Nenhuma**: Preferir bordas sutis

## 🧩 Componentes

### Layout

#### AppShell
Container principal com 3 áreas: Sidebar, Topbar e Conteúdo.

```tsx
<AppShell sidebar={...} topbar={...}>
  {/* Conteúdo da página */}
</AppShell>
```

**Responsividade**:
- Desktop: Sidebar fixa (280px)
- Tablet/Mobile: Sidebar colapsável em drawer

#### Sidebar
Navegação lateral fixa.

```tsx
<Sidebar
  logo={<Logo />}
  primaryAction={<Button>Novo Chat</Button>}
  footer={<Footer />}
>
  <SidebarSearch />
  <SidebarSection label="ASSISTENTES">
    <SidebarItem icon={...} label="..." active />
  </SidebarSection>
</Sidebar>
```

**Dimensões**:
- Largura: 280px
- Padding interno: 16px

**Estados do SidebarItem**:
- Default: Cinza 700, sem background
- Hover: Cinza 900, background cinza 50
- Active: Cinza 900, background cinza 100, font-weight 500

#### Topbar
Barra superior com seletor de modelo e perfil.

```tsx
<Topbar
  modelSelector={<ModelSelector modelName="Gemini Lite 2.5" />}
  userProfile={<UserProfile name="..." role="..." />}
  actions={/* Ações opcionais */}
/>
```

**Dimensões**:
- Altura: 64px
- Padding: 16px horizontal

#### PageLayout
Wrapper para conteúdo das páginas.

```tsx
<PageLayout centered maxWidth="xl">
  <PageHeader title="..." subtitle="..." actions={...} />
  {/* Conteúdo */}
</PageLayout>
```

**Max Widths**:
- sm: 768px
- md: 1024px
- lg: 1280px
- xl: 1440px
- 2xl: 1600px
- full: 100%

### Inputs

#### MainPromptInput
Campo principal de input para chat.

```tsx
<MainPromptInput
  placeholder="Como posso ajudar você hoje?"
  onSubmit={(value) => ...}
  actions={<QuickAction label="Pesquisa na Web" />}
/>
```

**Características**:
- Border radius: 24px (pill-like)
- Auto-resize do textarea
- Botão de envio integrado
- Suporte para ações rápidas

#### SidebarSearch
Campo de busca na sidebar.

```tsx
<SidebarSearch
  value={query}
  onChange={setQuery}
  placeholder="Pesquisar"
/>
```

### Botões

#### PrimaryButton
Botão de ação primária (teal).

```tsx
<PrimaryButton
  icon={<Icon />}
  size="md"
  fullWidth
  onClick={...}
>
  Texto
</PrimaryButton>
```

**Tamanhos**:
- sm: px-3 py-2, text-sm
- md: px-4 py-2.5, text-sm
- lg: px-6 py-3, text-base

**Estados**:
- Default: bg-teal-500
- Hover: bg-teal-600
- Active: bg-teal-700
- Disabled: bg-gray-100, text-gray-400

#### QuickAction
Botão secundário para ações rápidas.

```tsx
<QuickAction
  icon={<Globe />}
  label="Pesquisa na Web"
  onClick={...}
/>
```

**Estilo**: Pill com borda, background branco

### Cards

#### Card
Container padrão para conteúdo.

```tsx
<Card padding="md" hover>
  {/* Conteúdo */}
</Card>
```

**Padding Options**:
- none: sem padding
- sm: 16px
- md: 24px
- lg: 32px

**Características**:
- Border: 1px cinza 200
- Border radius: 16px
- Hover (opcional): Sombra sutil + borda cinza 300

#### SuggestionCard
Card pequeno para sugestões.

```tsx
<SuggestionCard
  icon={<Lightbulb />}
  title="Título"
  description="Descrição curta..."
  onClick={...}
/>
```

**Layout**: Grid 1-2-4 colunas (mobile-tablet-desktop)

## 📱 Responsividade

### Breakpoints
- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

### Adaptações

#### Mobile (< 640px)
- Sidebar → Drawer (hambúrguer menu)
- Topbar: Esconder texto do usuário, apenas avatar
- Grids: 1 coluna
- Padding reduzido (16px → 12px)

#### Tablet (640px - 1024px)
- Sidebar → Colapsável
- Grids: 2 colunas
- Topbar: Texto completo

#### Desktop (> 1024px)
- Sidebar fixa
- Grids: Até 4 colunas
- Máximo aproveitamento do espaço

## 🎨 Guia de Estilo

### Princípios
1. **Minimalismo**: Muito espaço em branco, elementos limpos
2. **Hierarquia sutil**: Usar peso, cor e tamanho moderadamente
3. **Consistência**: 8pt grid em tudo
4. **Funcionalidade**: Alto contraste, acessível
5. **Suavidade**: Transições de 150-200ms

### Uso de Cores
- **Background principal**: Branco
- **Texto principal**: Cinza 900
- **Texto secundário**: Cinza 500
- **Bordas**: Cinza 100-200
- **Destaques**: Teal 500
- **Estados**: Cinza 50 (hover), Cinza 100 (active)

### Espaçamentos Padrão
- **Interno (padding)**: 16px, 24px, 32px
- **Entre elementos (gap)**: 8px, 12px, 16px, 24px
- **Margens (margin)**: 16px, 24px, 32px

### Transições
- **Padrão**: 150ms ease-in-out
- **Drawer**: 200ms ease-in-out
- **Propriedades**: colors, background-color, border-color, transform

## 📦 Uso do Design System

### Importação
```tsx
import {
  AppShell,
  Sidebar,
  SidebarItem,
  Topbar,
  PageLayout,
  PrimaryButton,
} from "./components/khon";
```

### Exemplo Completo
```tsx
function MyPage() {
  return (
    <AppShell
      sidebar={
        <Sidebar logo={<Logo />} primaryAction={<PrimaryButton>Novo</PrimaryButton>}>
          <SidebarSection label="MENU">
            <SidebarItem icon={<Home />} label="Início" active />
          </SidebarSection>
        </Sidebar>
      }
      topbar={
        <Topbar
          modelSelector={<ModelSelector modelName="Gemini" />}
          userProfile={<UserProfile name="User" />}
        />
      }
    >
      <PageLayout maxWidth="xl">
        <PageHeader title="Título" subtitle="Subtítulo" />
        <Card>Conteúdo</Card>
      </PageLayout>
    </AppShell>
  );
}
```

## 🔄 Adicionando Novas Features

1. **Nova Página**: Use `<PageLayout>` + `<PageHeader>`
2. **Nova Seção na Sidebar**: Adicione `<SidebarSection>` com `<SidebarItem>`
3. **Nova Funcionalidade no Topbar**: Use a prop `actions`
4. **Novo Tipo de Card**: Estenda `<Card>` ou crie variante

## ✅ Checklist para Novos Componentes

- [ ] Usa 8pt grid
- [ ] Cores do design system
- [ ] Border radius consistente (8/12/16px)
- [ ] Transições suaves (150-200ms)
- [ ] Responsivo (mobile, tablet, desktop)
- [ ] Estados hover/active/disabled
- [ ] Acessibilidade (ARIA, keyboard)
- [ ] Documentação no código

---

**Versão**: 1.0.0  
**Produto**: KHON.AI  
**Data**: Fevereiro 2026
