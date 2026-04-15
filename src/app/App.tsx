import { AddEditModelPage } from "./pages/AddEditModelPage";
import { GovernanceOverviewPage } from "./pages/GovernanceOverviewPage";
import { GovernancePoliciesPage } from "./pages/GovernancePoliciesPage";
import { ITForumCalendarPage } from "./pages/ITForumCalendarPage";
import { ITForumSpeakersPage } from "./pages/ITForumSpeakersPage";
import { ITForumCompaniesPage } from "./pages/ITForumCompaniesPage";
import { ITForumMapPage } from "./pages/ITForumMapPage";
import { ITForumNewsPage } from "./pages/ITForumNewsPage";
import { WeikenTalksPage } from "./pages/WeikenTalksPage";
import { ConventionDashboardPage } from "./pages/ConventionDashboardPage";
import { NewAgentPage } from "./pages/NewAgentPage";
import { MyAgentsPage } from "./pages/MyAgentsPage";
import { ExternalAgentsConfigPage } from "./pages/ExternalAgentsConfigPage";
import { NewFolderPage } from "./pages/NewFolderPage";
import { AICoursesPage } from "./pages/AICoursesPage";
import { SummarizeTextPage } from "./pages/SummarizeTextPage";
import { TranslatePage } from "./pages/TranslatePage";
import { SlideCreatorPage } from "./pages/SlideCreatorPage";
import { ImageVideoCreatorPage } from "./pages/ImageVideoCreatorPage";
import { MagicWandPage } from "./pages/MagicWandPage";
import { AIAssistantsPage } from "./pages/AIAssistantsPage";
import { CreateKnowledgePage } from "./pages/CreateKnowledgePage";
import { ExecutiveOverviewPage } from "./pages/ExecutiveOverviewPage";
import { ModelPerformancePage } from "./pages/ModelPerformancePage";
import { SecurityCompliancePage } from "./pages/SecurityCompliancePage";
import { UsersAccessControlPage } from "./pages/UsersAccessControlPage";
import { PlaygroundPage } from "./pages/PlaygroundPage";
import { LandingPage } from "./pages/LandingPage";

import { useState } from "react";
import { TokenUsagePage } from "./pages/TokenUsagePage";
import { AuditManagerPage } from "./pages/AuditManagerPage";
import { AppShell } from "./components/khon/AppShell";
import { Sidebar, SidebarItem, SidebarSection, SidebarSearch } from "./components/khon/Sidebar";
import { Topbar, ModelSelector, UserProfile } from "./components/khon/Topbar";
import { PrimaryButton } from "./components/khon/PrimaryButton";
import { ChatListSection } from "./components/khon/ChatList";
import { HomePage } from "./pages/HomePage";
import { PromptsPage } from "./pages/PromptsPage";
import { ModelsPage } from "./pages/ModelsPage";
import { UsersPage } from "./pages/UsersPage";
import { ArchivedChatsPage } from "./pages/ArchivedChatsPage";
import { KnowledgeBasePage } from "./pages/KnowledgeBasePage";
import { GuardrailPage } from "./pages/GuardrailPage";
import {
  MessageSquarePlus,
  MessageSquare,
  Archive,
  FolderPlus,
  Folder,
  Database,
  Brain,
  BookOpen,
  GraduationCap,
  FileSearch,
  Languages,
  Presentation,
  ImagePlus,
  TestTube,
  UsersRound,
  Lock,
  Monitor,
  Cpu,
  Play,
  Sliders,
  Users,
  LifeBuoy,
  Sparkles,
  CreditCard,
  FileCheck,
  PieChart,
  BarChart2,
  Shield,
  Gavel,
  Keyboard,
  Volume2,
  Star,
  Cable,
  ToggleLeft,
  FileText,
  Wrench,
  Settings,
  FileImage,
  Terminal,
  Globe,
  Workflow,
  Palette,
  ChevronRight,
  Calendar,
  Newspaper,
  MapPin,
  Building2,
  Bot,
} from "lucide-react";

type PageType = "home" | "landing" | "prompts" | "models" | "users" | "archived" | "knowledge" | "guardrails" | "token-usage" | "audit-manager" | "new-folder" | "ai-courses" | "summarize-text" | "translate" | "slide-creator" | "image-video-creator" | "magic-wand" | "ai-assistants" | "create-knowledge" | "executive-overview" | "model-performance" | "security-compliance" | "users-access-control" | "playground" | "add-edit-model" | "governance-overview" | "governance-policies" | "it-forum-calendar" | "it-forum-speakers" | "it-forum-companies" | "it-forum-map" | "it-forum-news" | "weiken-talks" | "convention-dashboard" | "new-agent" | "my-agents" | "external-agents-config";

// Chat History Group Component
function ChatHistoryGroup({ label, chats, showFolderIcon }: { label: string; chats: { id: string; title: string }[]; showFolderIcon?: boolean }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-3 py-2 text-left text-[10px] font-semibold text-gray-500 hover:text-gray-700 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-between group"
      >
        <span className="uppercase">{label}</span>
        <ChevronRight className={`w-3.5 h-3.5 transition-transform ${isOpen ? 'rotate-90' : ''}`} />
      </button>
      
      {isOpen && (
        <div className="mt-1 space-y-0.5">
          {chats.map((chat) => (
            <button
              key={chat.id}
              className="w-full px-3 py-2 text-left text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition-colors flex items-center gap-2"
            >
              {showFolderIcon && <Folder className="w-4 h-4 text-gray-500 flex-shrink-0" />}
              <span className="truncate">{chat.title}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function App() {
  const [currentPage, setCurrentPage] = useState<PageType>("landing");
  const [searchQuery, setSearchQuery] = useState("");
  const [showArchivedChats, setShowArchivedChats] = useState(false);

  // Sample archived chats data
  const archivedChats = [
    {
      id: 1,
      title: "Ajuda para elaborar AI",
      preview: "Receitas, ações, responsividade...",
      time: "2d",
    },
    {
      id: 2,
      title: "Auxílio para criação",
      preview: "Ensaio, cronograma...",
      time: "5d",
    },
    {
      id: 3,
      title: "Últimos 7 dias",
      preview: "Resultados último jogo SA",
      time: "7d",
    },
    {
      id: 4,
      title: "Guia de Botões Esportivo",
      preview: "Design system e componentes",
      time: "10d",
    },
  ];

  // Render current page
  const renderPage = () => {
    switch (currentPage) {
      case "landing":
        return <LandingPage />;
      case "home":
        return <HomePage />;
      case "prompts":
        return <PromptsPage />;
      case "models":
        return <ModelsPage 
          onNavigateToAdd={() => setCurrentPage("add-edit-model")}
          onNavigateToEdit={(model) => setCurrentPage("add-edit-model")}
        />;
      case "users":
        return <UsersPage />;
      case "archived":
        return <ArchivedChatsPage />;
      case "knowledge":
        return <KnowledgeBasePage onNavigateToCreate={() => setCurrentPage("create-knowledge")} />;
      case "guardrails":
        return <GuardrailPage />;
      case "token-usage":
        return <TokenUsagePage />;
      case "audit-manager":
        return <AuditManagerPage />;
      case "new-folder":
        return <NewFolderPage />;
      case "ai-courses":
        return <AICoursesPage />;
      case "summarize-text":
        return <SummarizeTextPage />;
      case "translate":
        return <TranslatePage />;
      case "slide-creator":
        return <SlideCreatorPage />;
      case "image-video-creator":
        return <ImageVideoCreatorPage />;
      case "magic-wand":
        return <MagicWandPage />;
      case "ai-assistants":
        return <AIAssistantsPage />;
      case "create-knowledge":
        return <CreateKnowledgePage onBack={() => setCurrentPage("knowledge")} />;
      case "executive-overview":
        return <ExecutiveOverviewPage />;
      case "model-performance":
        return <ModelPerformancePage />;
      case "security-compliance":
        return <SecurityCompliancePage />;
      case "users-access-control":
        return <UsersAccessControlPage />;
      case "playground":
        return <PlaygroundPage />;
      case "add-edit-model":
        return <AddEditModelPage onBack={() => setCurrentPage("models")} />;
      case "governance-overview":
        return <GovernanceOverviewPage />;
      case "governance-policies":
        return <GovernancePoliciesPage />;
      case "it-forum-calendar":
        return <ITForumCalendarPage />;
      case "it-forum-speakers":
        return <ITForumSpeakersPage />;
      case "it-forum-companies":
        return <ITForumCompaniesPage />;
      case "it-forum-map":
        return <ITForumMapPage />;
      case "it-forum-news":
        return <ITForumNewsPage />;
      case "weiken-talks":
        return <WeikenTalksPage />;
      case "convention-dashboard":
        return <ConventionDashboardPage />;
      case "new-agent":
        return <NewAgentPage onBack={() => setCurrentPage("my-agents")} />;
      case "my-agents":
        return <MyAgentsPage onNavigateToCreate={() => setCurrentPage("new-agent")} />;
      case "external-agents-config":
        return <ExternalAgentsConfigPage />;
      default:
        return <HomePage />;
    }
  };

  // If landing page, render without AppShell
  if (currentPage === "landing") {
    return <LandingPage />;
  }

  return (
    <AppShell
      sidebar={
        <Sidebar
          logo={
            <div className="flex items-center gap-2">
              <span className="text-lg font-semibold text-gray-900">KHON</span>
              <span className="text-lg font-semibold text-teal-500">.AI</span>
              <span className="px-1.5 py-0.5 bg-teal-500 text-white text-[10px] font-medium rounded">
                PRO
              </span>
            </div>
          }
          primaryAction={
            <PrimaryButton
              icon={<MessageSquarePlus className="w-4 h-4" />}
              fullWidth
              onClick={() => setCurrentPage("home")}
            >
              Novo Chat
            </PrimaryButton>
          }
          footer={
            <div className="text-center">
              <p className="text-xs text-gray-400">
                POWERED BY{" "}
                <span className="text-gray-500 font-medium">OVERLABS</span>
              </p>
            </div>
          }
        >
          {/* Search */}
          <div className="mb-4">
            <SidebarSearch
              value={searchQuery}
              onChange={setSearchQuery}
              placeholder="Pesquisar"
            />
          </div>

          {/* Histórico Section */}
          <SidebarSection label="HISTÓRICO" collapsible defaultOpen={true}>
            <SidebarItem 
              label="Chats Arquivados" 
              icon={<Archive className="w-4 h-4" />}
              active={currentPage === "archived"}
              onClick={() => setCurrentPage("archived")}
            />
            
            <SidebarItem 
              label="Nova Pasta" 
              icon={<FolderPlus className="w-4 h-4" />}
              active={currentPage === "new-folder"}
              onClick={() => setCurrentPage("new-folder")}
            />
            
            {/* Histórico de Chats com grupos colapsáveis */}
            <div className="space-y-1 mt-4">
              {/* Minhas Pastas */}
              <ChatHistoryGroup
                label="Minhas Pastas"
                showFolderIcon={true}
                chats={[
                  { id: "folder-1", title: "Projeto Khon.AI" },
                  { id: "folder-2", title: "Política TI" },
                ]}
              />

              {/* Hoje */}
              <ChatHistoryGroup
                label="Hoje"
                chats={[
                  { id: "1", title: "Análise de Dashboard Analytics" },
                  { id: "2", title: "Revisão de código Python" },
                ]}
              />

              {/* Ontem */}
              <ChatHistoryGroup
                label="Ontem"
                chats={[
                  { id: "3", title: "Otimização de queries SQL" },
                  { id: "4", title: "Implementação de API RESTful" },
                ]}
              />

              {/* Últimos 7 dias */}
              <ChatHistoryGroup
                label="Últimos 7 dias"
                chats={[
                  { id: "5", title: "Guia de Eventos Musicais" },
                  { id: "6", title: "Sistema de IA para recomendações" },
                ]}
              />

              {/* Último mês */}
              <ChatHistoryGroup
                label="Último mês"
                chats={[
                  { id: "7", title: "Planejamento Estratégico Q1" },
                  { id: "8", title: "Análise de dados de vendas" },
                ]}
              />

              {/* 2025 */}
              <ChatHistoryGroup
                label="2025"
                chats={[
                  { id: "9", title: "Retrospectiva Anual 2025" },
                  { id: "10", title: "Metas e Objetivos 2025" },
                ]}
              />
            </div>
          </SidebarSection>

          {/* Assistentes Section */}
          <SidebarSection label="ASSISTENTES" collapsible defaultOpen={true}>
            <SidebarItem
              icon={<Database className="w-4 h-4" />}
              label="Arquivos de Conhecimento"
              active={currentPage === "knowledge"}
              onClick={() => setCurrentPage("knowledge")}
            />
            <SidebarItem
              icon={<Brain className="w-4 h-4" />}
              label="Assistentes de IA"
              active={currentPage === "ai-assistants"}
              onClick={() => setCurrentPage("ai-assistants")}
            />
            <SidebarItem
              icon={<BookOpen className="w-4 h-4" />}
              label="Biblioteca de Prompt"
              active={currentPage === "prompts"}
              onClick={() => setCurrentPage("prompts")}
            />
            <SidebarItem
              icon={<GraduationCap className="w-4 h-4" />}
              label="Cursos de IA"
              active={currentPage === "ai-courses"}
              onClick={() => setCurrentPage("ai-courses")}
            />
            <SidebarItem
              icon={<FileSearch className="w-4 h-4" />}
              label="Resumir Textos"
              active={currentPage === "summarize-text"}
              onClick={() => setCurrentPage("summarize-text")}
            />
            <SidebarItem
              icon={<Languages className="w-4 h-4" />}
              label="Traduzir"
              active={currentPage === "translate"}
              onClick={() => setCurrentPage("translate")}
            />
            <SidebarItem
              icon={<Presentation className="w-4 h-4" />}
              label="Criador de Slides"
              active={currentPage === "slide-creator"}
              onClick={() => setCurrentPage("slide-creator")}
            />
            <SidebarItem
              icon={<ImagePlus className="w-4 h-4" />}
              label="Criação de Imagem e Vídeo"
              active={currentPage === "image-video-creator"}
              onClick={() => setCurrentPage("image-video-creator")}
            />
          </SidebarSection>

          {/* Agentes Section */}
          <SidebarSection label="AGENTES" collapsible defaultOpen={false}>
            <SidebarItem
              icon={<Bot className="w-4 h-4" />}
              label="Novo Agente"
              active={currentPage === "new-agent"}
              onClick={() => setCurrentPage("new-agent")}
            />
            <SidebarItem
              icon={<Bot className="w-4 h-4" />}
              label="Meus Agentes"
              active={currentPage === "my-agents"}
              onClick={() => setCurrentPage("my-agents")}
            />
            <SidebarItem
              icon={<Bot className="w-4 h-4" />}
              label="Configuração de Agentes Externos"
              active={currentPage === "external-agents-config"}
              onClick={() => setCurrentPage("external-agents-config")}
            />
          </SidebarSection>

          {/* Administrador Section */}
          <SidebarSection label="ADMINISTRADOR" collapsible defaultOpen={false}>
            <SidebarItem
              icon={<UsersRound className="w-4 h-4" />}
              label="Usuários & Controle de Acesso"
              active={currentPage === "users-access-control"}
              onClick={() => setCurrentPage("users-access-control")}
            />
            <SidebarItem
              icon={<Lock className="w-4 h-4" />}
              label="Guardrails"
              active={currentPage === "guardrails"}
              onClick={() => setCurrentPage("guardrails")}
            />
            <SidebarItem
              icon={<Cpu className="w-4 h-4" />}
              label="Modelos"
              active={currentPage === "models"}
              onClick={() => setCurrentPage("models")}
            />
            <SidebarItem
              icon={<Users className="w-4 h-4" />}
              label="Hierarquia de Usuários"
              active={currentPage === "users"}
              onClick={() => setCurrentPage("users")}
            />
          </SidebarSection>

          {/* Analytics Section */}
          <SidebarSection label="ANALYTICS" collapsible defaultOpen={false}>
            <SidebarItem
              icon={<PieChart className="w-4 h-4" />}
              label="Executive Overview"
              active={currentPage === "executive-overview"}
              onClick={() => setCurrentPage("executive-overview")}
            />
            <SidebarItem
              icon={<FileCheck className="w-4 h-4" />}
              label="Audit & Session"
              active={currentPage === "audit-manager"}
              onClick={() => setCurrentPage("audit-manager")}
            />
            <SidebarItem
              icon={<CreditCard className="w-4 h-4" />}
              label="Usage & Cost"
              active={currentPage === "token-usage"}
              onClick={() => setCurrentPage("token-usage")}
            />
            <SidebarItem
              icon={<Shield className="w-4 h-4" />}
              label="Security & Compliance"
              active={currentPage === "security-compliance"}
              onClick={() => setCurrentPage("security-compliance")}
            />
            <SidebarItem
              icon={<BarChart2 className="w-4 h-4" />}
              label="Model Performance"
              active={currentPage === "model-performance"}
              onClick={() => setCurrentPage("model-performance")}
            />
            <SidebarItem
              icon={<Monitor className="w-4 h-4" />}
              label="Convenção Waiken"
              active={currentPage === "convention-dashboard"}
              onClick={() => setCurrentPage("convention-dashboard")}
            />
          </SidebarSection>

          {/* Governança Section */}
          <SidebarSection label="GOVERNANÇA" collapsible defaultOpen={false}>
            <SidebarItem
              icon={<Gavel className="w-4 h-4" />}
              label="Overview"
              active={currentPage === "governance-overview"}
              onClick={() => setCurrentPage("governance-overview")}
            />
            <SidebarItem
              icon={<FileText className="w-4 h-4" />}
              label="Policies"
              active={currentPage === "governance-policies"}
              onClick={() => setCurrentPage("governance-policies")}
            />
          </SidebarSection>

          {/* IT Forum Section */}
          <SidebarSection label="IT FORUM" collapsible defaultOpen={false}>
            <SidebarItem
              icon={<Calendar className="w-4 h-4" />}
              label="Calendário do Evento"
              active={currentPage === "it-forum-calendar"}
              onClick={() => setCurrentPage("it-forum-calendar")}
            />
            <SidebarItem
              icon={<Users className="w-4 h-4" />}
              label="Palestrantes"
              active={currentPage === "it-forum-speakers"}
              onClick={() => setCurrentPage("it-forum-speakers")}
            />
            <SidebarItem
              icon={<Building2 className="w-4 h-4" />}
              label="Empresas IT Forum"
              active={currentPage === "it-forum-companies"}
              onClick={() => setCurrentPage("it-forum-companies")}
            />
            <SidebarItem
              icon={<MapPin className="w-4 h-4" />}
              label="Mapa do Evento"
              active={currentPage === "it-forum-map"}
              onClick={() => setCurrentPage("it-forum-map")}
            />
            <SidebarItem
              icon={<Newspaper className="w-4 h-4" />}
              label="Notícias IT Forum"
              active={currentPage === "it-forum-news"}
              onClick={() => setCurrentPage("it-forum-news")}
            />
          </SidebarSection>

          {/* Convenção Weiken Section */}
          <SidebarSection label="CONVENÇÃO WEIKEN" collapsible defaultOpen={false}>
            <SidebarItem
              icon={<Presentation className="w-4 h-4" />}
              label="Resumo de Palestras"
              active={currentPage === "weiken-talks"}
              onClick={() => setCurrentPage("weiken-talks")}
            />
          </SidebarSection>

          {/* Configurações Section */}
          <SidebarSection label="CONFIGURAÇÕES" collapsible defaultOpen={false}>
            <SidebarItem
              icon={<Play className="w-4 h-4" />}
              label="Playground"
              active={currentPage === "playground"}
              onClick={() => setCurrentPage("playground")}
            />
            <SidebarItem
              icon={<Sliders className="w-4 h-4" />}
              label="Preferências"
            />
            <SidebarItem
              icon={<LifeBuoy className="w-4 h-4" />}
              label="Suporte Overlabs"
            />
          </SidebarSection>

          {/* Admin Overlabs Section */}
          <SidebarSection label="ADMIN OVERLABS" collapsible defaultOpen={false}>
            <SidebarItem
              icon={<Sparkles className="w-4 h-4" />}
              label="Varinha Mágica"
              active={currentPage === "magic-wand"}
              onClick={() => setCurrentPage("magic-wand")}
            />
            <SidebarItem
              icon={<Keyboard className="w-4 h-4" />}
              label="Atalhos do Teclado"
            />
            <SidebarItem
              icon={<Volume2 className="w-4 h-4" />}
              label="Áudio"
            />
            <SidebarItem
              icon={<Star className="w-4 h-4" />}
              label="Avaliações"
            />
            <SidebarItem
              icon={<Database className="w-4 h-4" />}
              label="Banco de Dados"
            />
            <SidebarItem
              icon={<Cable className="w-4 h-4" />}
              label="Conexões"
            />
            <SidebarItem
              icon={<ToggleLeft className="w-4 h-4" />}
              label="Controles"
            />
            <SidebarItem
              icon={<FileText className="w-4 h-4" />}
              label="Documentos (RAG)"
            />
            <SidebarItem
              icon={<Wrench className="w-4 h-4" />}
              label="Ferramentas"
            />
            <SidebarItem
              icon={<FileText className="w-4 h-4" />}
              label="Funções"
            />
            <SidebarItem
              icon={<Settings className="w-4 h-4" />}
              label="Geral"
            />
            <SidebarItem
              icon={<FileImage className="w-4 h-4" />}
              label="Imagens"
            />
            <SidebarItem
              icon={<Monitor className="w-4 h-4" />}
              label="Interface"
            />
            <SidebarItem
              icon={<Terminal className="w-4 h-4" />}
              label="Interpretador de código"
            />
            <SidebarItem
              icon={<Cpu className="w-4 h-4" />}
              label="Modelos"
            />
            <SidebarItem
              icon={<Globe className="w-4 h-4" />}
              label="Pesquisa na WEB"
            />
            <SidebarItem
              icon={<Workflow className="w-4 h-4" />}
              label="Pipeline"
            />
            <SidebarItem
              icon={<Palette className="w-4 h-4" />}
              label="Tema Personalizado"
            />
            <SidebarItem
              icon={<Bot className="w-4 h-4" />}
              label="Bot"
            />
          </SidebarSection>
        </Sidebar>
      }
      topbar={
        <Topbar
          modelSelector={<ModelSelector modelName="Gemini Lite 2.5" />}
          userProfile={
            <UserProfile name="Paulo Egidio Rodri..." role="Admin Root" />
          }
        />
      }
    >
      {renderPage()}
    </AppShell>
  );
}

export default App;