import { useState } from "react";
import {
  Download,
  Save,
  Bell,
  Shield,
  Filter,
  RefreshCw,
  X,
  Search,
  MessageSquare,
  Activity,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Eye,
  FileText,
  Clock,
  User,
  Users,
  ExternalLink,
  StickyNote,
  Flag,
  ChevronRight,
} from "lucide-react";
import { PageHeader, Card } from "../components/khon/PageLayout";

type TabType = "employees" | "sessions" | "records";
type ViewToggle = "tokens" | "cost" | "requests";

interface SessionRecord {
  id: string;
  timestamp: string;
  prompt: string; // Mensagem enviada para a IA
  response?: string; // Resposta da IA (opcional)
  tokensIn: number;
  tokensOut: number;
  tokensTotal: number;
  latency: number;
  status: "success" | "error";
  moderationDecision: "allow" | "flag" | "block" | "redact";
}

interface Conversation {
  id: string;
  timestamp: string;
  feature: string;
  model: string;
  moderationStatus: "allow" | "flag" | "block" | "redact";
  snippet: string;
  recordCount: number;
  promptQuality: number; // 0-100
  records: SessionRecord[];
}

interface Employee {
  id: string;
  name: string;
  avatar: string;
  team: string;
  area: string;
  totalSessions: number;
  avgPromptQuality: number;
  tokensUsed: number;
  lastActivity: string;
  conversations: Conversation[];
}

interface Trace {
  id: string;
  timestamp: string;
  employee: string;
  team: string;
  feature: string;
  model: string;
  tokensIn: number;
  tokensOut: number;
  tokensTotal: number;
  latency: number;
  toolCalls: number;
  moderationDecision: "allow" | "flag" | "block" | "redact";
  status: "success" | "error";
}

export function AuditManagerPage() {
  const [activeTab, setActiveTab] = useState<TabType>("employees");
  const [showFilters, setShowFilters] = useState(true);
  const [selectedEmployee, setSelectedEmployee] = useState<string | null>(null);
  const [selectedSession, setSelectedSession] = useState<string | null>(null);
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null);
  const [selectedTrace, setSelectedTrace] = useState<string | null>(null);
  const [autoRefresh, setAutoRefresh] = useState(false);

  // Filter states
  const [filters, setFilters] = useState({
    area: "Engenharia",
    team: "Todos",
    employee: "Todos",
    feature: "Todos",
    dateRange: "30d",
    model: "Todos",
    moderation: "Todos",
  });

  const hasActiveFilters = Object.values(filters).some((v) => v !== "Todos" && v !== "30d");

  const clearFilters = () => {
    setFilters({
      area: "Engenharia",
      team: "Todos",
      employee: "Todos",
      feature: "Todos",
      dateRange: "30d",
      model: "Todos",
      moderation: "Todos",
    });
  };

  return (
    <div className="flex flex-col h-full">
      <PageHeader
        title="Audit Manager"
        subtitle="Audite o uso de IA da sua área: conversas, traces, funcionalidades e métricas."
        actions={
          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors" title="Políticas">
              <Shield className="w-4 h-4 text-gray-600" />
            </button>
            <button className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2">
              <Download className="w-4 h-4" />
              Export
            </button>
            <button className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2">
              <Save className="w-4 h-4" />
              Salvar visão
            </button>
            <button className="px-4 py-2 bg-teal-500 text-white rounded-lg text-sm font-medium hover:bg-teal-600 transition-colors flex items-center gap-2">
              <Bell className="w-4 h-4" />
              Criar alerta
            </button>
          </div>
        }
      />

      {/* Tabs */}
      <div className="border-b border-gray-200 mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">
            {[
              { value: "employees", label: "Funcionários" },
              { value: "sessions", label: "Sessões", disabled: !selectedEmployee },
              { value: "records", label: "Records", disabled: !selectedSession },
            ].map((tab) => (
              <button
                key={tab.value}
                onClick={() => !tab.disabled && setActiveTab(tab.value as TabType)}
                disabled={tab.disabled}
                className={`pb-3 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.value
                    ? "border-teal-500 text-teal-600"
                    : tab.disabled
                    ? "border-transparent text-gray-300 cursor-not-allowed"
                    : "border-transparent text-gray-500 hover:text-gray-700 cursor-pointer"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Breadcrumb */}
          {(selectedEmployee || selectedSession) && (
            <div className="flex items-center gap-2 text-sm">
              <button
                onClick={() => {
                  setActiveTab("employees");
                  setSelectedEmployee(null);
                  setSelectedSession(null);
                }}
                className="text-gray-500 hover:text-gray-700"
              >
                Funcionários
              </button>
              {selectedEmployee && (
                <>
                  <span className="text-gray-400">/</span>
                  <button
                    onClick={() => {
                      setActiveTab("sessions");
                      setSelectedSession(null);
                    }}
                    className={selectedSession ? "text-gray-500 hover:text-gray-700" : "text-gray-900 font-medium"}
                  >
                    {selectedEmployee}
                  </button>
                </>
              )}
              {selectedSession && (
                <>
                  <span className="text-gray-400">/</span>
                  <span className="text-gray-900 font-medium">Records</span>
                </>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Filter Bar */}
      <Card>
        <div className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-gray-400" />
              <span className="text-sm font-medium text-gray-700">Filtros</span>
              {hasActiveFilters && (
                <span className="px-2 py-0.5 bg-teal-100 text-teal-700 text-xs font-medium rounded">
                  {Object.values(filters).filter((v) => v !== "Todos" && v !== "30d" && v !== "Engenharia").length} ativos
                </span>
              )}
            </div>
            <div className="flex items-center gap-2">
              {activeTab === "traces" && (
                <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={autoRefresh}
                    onChange={(e) => setAutoRefresh(e.target.checked)}
                    className="rounded border-gray-300 text-teal-500 focus:ring-teal-500"
                  />
                  <RefreshCw className={`w-3 h-3 ${autoRefresh ? "text-teal-500" : ""}`} />
                  Auto-refresh
                </label>
              )}
              {hasActiveFilters && (
                <button
                  onClick={clearFilters}
                  className="text-xs text-gray-600 hover:text-gray-900 font-medium"
                >
                  Clear
                </button>
              )}
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 rounded text-xs font-medium text-gray-700 transition-colors"
              >
                {showFilters ? "Ocultar" : "Expandir"}
              </button>
            </div>
          </div>

          {showFilters && (
            <div className="grid grid-cols-7 gap-4 mt-4 pt-4 border-t border-gray-200">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-2">
                  Área
                </label>
                <select
                  value={filters.area}
                  onChange={(e) => setFilters({ ...filters, area: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                >
                  <option>Engenharia</option>
                  <option>Produto</option>
                  <option>Marketing</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-2">
                  Equipe/Squad
                </label>
                <select
                  value={filters.team}
                  onChange={(e) => setFilters({ ...filters, team: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                >
                  <option>Todos</option>
                  <option>Backend</option>
                  <option>Frontend</option>
                  <option>Data</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-2">
                  Funcionário
                </label>
                <select
                  value={filters.employee}
                  onChange={(e) => setFilters({ ...filters, employee: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                >
                  <option>Todos</option>
                  <option>Paulo Egidio</option>
                  <option>Ana Silva</option>
                  <option>Carlos Santos</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-2">
                  Funcionalidade
                </label>
                <select
                  value={filters.feature}
                  onChange={(e) => setFilters({ ...filters, feature: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                >
                  <option>Todos</option>
                  <option>Chat</option>
                  <option>Content Moderation</option>
                  <option>Varinha Mágica</option>
                  <option>Documentos</option>
                  <option>Imagens</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-2">
                  Data
                </label>
                <select
                  value={filters.dateRange}
                  onChange={(e) => setFilters({ ...filters, dateRange: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                >
                  <option value="today">Hoje</option>
                  <option value="7d">Últimos 7 dias</option>
                  <option value="30d">Últimos 30 dias</option>
                  <option value="custom">Personalizado</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-2">
                  Modelo (LLM)
                </label>
                <select
                  value={filters.model}
                  onChange={(e) => setFilters({ ...filters, model: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                >
                  <option>Todos</option>
                  <option>Gemini Lite 2.5</option>
                  <option>GPT-4</option>
                  <option>Claude 3</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-2">
                  Moderação
                </label>
                <select
                  value={filters.moderation}
                  onChange={(e) => setFilters({ ...filters, moderation: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                >
                  <option>Todos</option>
                  <option>Allow</option>
                  <option>Flag</option>
                  <option>Block</option>
                  <option>Redact</option>
                </select>
              </div>
            </div>
          )}
        </div>
      </Card>

      {/* Tab Content */}
      <div className="flex-1 overflow-y-auto mt-6">
        {activeTab === "employees" && (
          <EmployeesTab
            selectedEmployee={selectedEmployee}
            setSelectedEmployee={(id) => {
              setSelectedEmployee(id);
              setActiveTab("sessions");
            }}
          />
        )}
        {activeTab === "sessions" && selectedEmployee && (
          <SessionsTab
            employeeId={selectedEmployee}
            selectedSession={selectedSession}
            setSelectedSession={(id) => {
              setSelectedSession(id);
              setActiveTab("traces");
            }}
          />
        )}
        {activeTab === "records" && selectedSession && (
          <RecordsTabContent
            sessionId={selectedSession}
          />
        )}
      </div>
    </div>
  );
}

// Employees Tab Component
function EmployeesTab({
  selectedEmployee,
  setSelectedEmployee,
}: {
  selectedEmployee: string | null;
  setSelectedEmployee: (id: string) => void;
}) {
  const employees: Employee[] = [
    {
      id: "emp-001",
      name: "Paulo Egidio",
      avatar: "PE",
      team: "Backend",
      area: "Engenharia",
      totalSessions: 24,
      avgPromptQuality: 82,
      tokensUsed: 182000,
      lastActivity: "14/02/2026 15:42",
      conversations: [],
    },
    {
      id: "emp-002",
      name: "Ana Silva",
      avatar: "AS",
      team: "Frontend",
      area: "Engenharia",
      totalSessions: 18,
      avgPromptQuality: 75,
      tokensUsed: 164000,
      lastActivity: "14/02/2026 14:28",
      conversations: [],
    },
    {
      id: "emp-003",
      name: "Carlos Santos",
      avatar: "CS",
      team: "Data",
      area: "Engenharia",
      totalSessions: 32,
      avgPromptQuality: 88,
      tokensUsed: 148000,
      lastActivity: "14/02/2026 13:15",
      conversations: [],
    },
    {
      id: "emp-004",
      name: "Mariana Costa",
      avatar: "MC",
      team: "Backend",
      area: "Engenharia",
      totalSessions: 15,
      avgPromptQuality: 65,
      tokensUsed: 132000,
      lastActivity: "14/02/2026 11:50",
      conversations: [],
    },
  ];

  return (
    <div className="pb-8">
      <Card>
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-sm font-semibold text-gray-900">Selecione um funcionário para ver as sessões</h3>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar funcionários..."
                className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {employees.map((emp) => (
              <div
                key={emp.id}
                onClick={() => setSelectedEmployee(emp.id)}
                className="p-6 border-2 border-gray-200 rounded-lg cursor-pointer transition-all hover:border-teal-500 hover:shadow-md"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-teal-500 text-white flex items-center justify-center text-lg font-semibold">
                      {emp.avatar}
                    </div>
                    <div>
                      <div className="text-base font-semibold text-gray-900">{emp.name}</div>
                      <div className="text-sm text-gray-500">{emp.team} • {emp.area}</div>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </div>

                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-200">
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Sessões</div>
                    <div className="text-xl font-semibold text-gray-900">{emp.totalSessions}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Qualidade</div>
                    <div className="flex items-center gap-1">
                      <PromptQualityBadge quality={emp.avgPromptQuality} />
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mb-1">Tokens</div>
                    <div className="text-base font-semibold text-gray-900">
                      {(emp.tokensUsed / 1000).toFixed(0)}K
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="text-xs text-gray-500">Última atividade</div>
                  <div className="text-sm font-medium text-gray-700 mt-1">{emp.lastActivity}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}

// Sessions Tab Component  
function SessionsTab({
  employeeId,
  selectedSession,
  setSelectedSession,
}: {
  employeeId: string;
  selectedSession: string | null;
  setSelectedSession: (id: string) => void;
}) {
  // Dummy data - in real app this would come from props or API based on employeeId
  const sessionsData: Record<string, { employee: Employee}> = {
    "emp-001": {
      employee: {
        id: "emp-001",
        name: "Paulo Egidio",
        avatar: "PE",
        team: "Backend",
        area: "Engenharia",
        totalSessions: 24,
        avgPromptQuality: 82,
        tokensUsed: 182000,
        lastActivity: "14/02/2026 15:42",
        conversations: [
          {
            id: "conv-001",
            timestamp: "14/02/2026 15:42",
            feature: "Chat",
            model: "Gemini Lite 2.5",
            moderationStatus: "allow",
            snippet: "Como posso otimizar queries SQL para melhorar performance do banco de dados?",
            recordCount: 8,
            promptQuality: 85,
            records: [],
          },
          {
            id: "conv-002",
            timestamp: "14/02/2026 14:20",
            feature: "Documentos",
            model: "Claude 3",
            moderationStatus: "allow",
            snippet: "Analise este arquivo de configuração e sugira melhorias de segurança",
            recordCount: 5,
            promptQuality: 90,
            records: [],
          },
          {
            id: "conv-003",
            timestamp: "14/02/2026 11:10",
            feature: "Chat",
            model: "GPT-4",
            moderationStatus: "allow",
            snippet: "Revisar código Python para implementação de API RESTful",
            recordCount: 12,
            promptQuality: 78,
            records: [],
          },
        ],
      },
    },
    "emp-002": {
      employee: {
        id: "emp-002",
        name: "Ana Silva",
        avatar: "AS",
        team: "Frontend",
        area: "Engenharia",
        totalSessions: 18,
        avgPromptQuality: 75,
        tokensUsed: 164000,
        lastActivity: "14/02/2026 14:28",
        conversations: [
          {
            id: "conv-004",
            timestamp: "14/02/2026 14:28",
            feature: "Content Moderation",
            model: "GPT-4",
            moderationStatus: "flag",
            snippet: "Preciso validar se este conteúdo gerado contém informações sensíveis...",
            recordCount: 5,
            promptQuality: 70,
            records: [],
          },
          {
            id: "conv-005",
            timestamp: "14/02/2026 12:15",
            feature: "Varinha Mágica",
            model: "Gemini Lite 2.5",
            moderationStatus: "allow",
            snippet: "Criar componente React para dashboard analytics",
            recordCount: 7,
            promptQuality: 80,
            records: [],
          },
        ],
      },
    },
    "emp-003": {
      employee: {
        id: "emp-003",
        name: "Carlos Santos",
        avatar: "CS",
        team: "Data",
        area: "Engenharia",
        totalSessions: 32,
        avgPromptQuality: 88,
        tokensUsed: 148000,
        lastActivity: "14/02/2026 13:15",
        conversations: [
          {
            id: "conv-006",
            timestamp: "14/02/2026 13:15",
            feature: "Documentos",
            model: "Claude 3",
            moderationStatus: "allow",
            snippet: "Gerar relatório executivo a partir dos dados de Q4 2025...",
            recordCount: 12,
            promptQuality: 90,
            records: [],
          },
          {
            id: "conv-007",
            timestamp: "14/02/2026 10:45",
            feature: "Chat",
            model: "GPT-4",
            moderationStatus: "allow",
            snippet: "Análise exploratória de dados de vendas com Python e Pandas",
            recordCount: 15,
            promptQuality: 92,
            records: [],
          },
        ],
      },
    },
    "emp-004": {
      employee: {
        id: "emp-004",
        name: "Mariana Costa",
        avatar: "MC",
        team: "Backend",
        area: "Engenharia",
        totalSessions: 15,
        avgPromptQuality: 65,
        tokensUsed: 132000,
        lastActivity: "14/02/2026 11:50",
        conversations: [
          {
            id: "conv-009",
            timestamp: "14/02/2026 11:50",
            feature: "Chat",
            model: "Gemini Lite 2.5",
            moderationStatus: "block",
            snippet: "Tentativa de obter informações confidenciais do sistema...",
            recordCount: 3,
            promptQuality: 45,
            records: [],
          },
          {
            id: "conv-010",
            timestamp: "13/02/2026 16:20",
            feature: "Chat",
            model: "Claude 3",
            moderationStatus: "allow",
            snippet: "ajuda codigo",
            recordCount: 4,
            promptQuality: 55,
            records: [],
          },
        ],
      },
    },
  };

  const data = sessionsData[employeeId];
  if (!data) return <div className="p-8 text-center text-gray-500">Funcionário não encontrado</div>;

  const { employee } = data;

  return (
    <div className="pb-8">
      <Card>
        <div className="p-6">
          <div className="flex items-center gap-4 mb-6 pb-4 border-b border-gray-200">
            <div className="w-12 h-12 rounded-full bg-teal-500 text-white flex items-center justify-center text-lg font-semibold">
              {employee.avatar}
            </div>
            <div className="flex-1">
              <h3 className="text-base font-semibold text-gray-900">{employee.name}</h3>
              <p className="text-sm text-gray-500">{employee.team} • {employee.conversations.length} sessões no período</p>
            </div>
          </div>

          <div className="space-y-3">
            {employee.conversations.map((session) => (
              <div
                key={session.id}
                onClick={() => setSelectedSession(session.id)}
                className="p-5 border-2 border-gray-200 rounded-lg cursor-pointer transition-all hover:border-teal-500 hover:shadow-md"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="text-sm text-gray-500">{session.timestamp}</div>
                  <ModerationBadge status={session.moderationStatus} />
                </div>

                <p className="text-base text-gray-900 mb-4">{session.snippet}</p>

                <div className="flex items-center gap-2 flex-wrap mb-4">
                  <span className="px-2 py-1 bg-blue-100 text-blue-700 text-sm font-medium rounded">
                    {session.feature}
                  </span>
                  <span className="px-2 py-1 bg-purple-100 text-purple-700 text-sm font-medium rounded">
                    {session.model}
                  </span>
                  <PromptQualityBadge quality={session.promptQuality} />
                  <span className="text-sm text-gray-500 ml-auto">{session.recordCount} records</span>
                </div>

                <div className="flex items-center justify-end pt-3 border-t border-gray-200">
                  <button className="text-sm text-teal-600 hover:text-teal-700 font-medium flex items-center gap-2">
                    Ver records
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}

// Records Tab Component
function RecordsTabContent({
  sessionId,
}: {
  sessionId: string;
}) {
  // Dummy data - in real app this would be fetched based on sessionId
  const sessionsRecordsData: Record<string, Conversation> = {
    "conv-001": {
      id: "conv-001",
      timestamp: "14/02/2026 15:42",
      feature: "Chat",
      model: "Gemini Lite 2.5",
      moderationStatus: "allow",
      snippet: "Como posso otimizar queries SQL para melhorar performance do banco de dados?",
      recordCount: 3,
      promptQuality: 85,
      records: [
        { 
          id: "rec-001-1", 
          timestamp: "15:42:01", 
          prompt: "Como posso otimizar queries SQL para melhorar performance do banco de dados?",
          response: "Para otimizar queries SQL, considere: 1) Criar índices apropriados nas colunas frequentemente buscadas, 2) Evitar SELECT *, 3) Usar EXPLAIN para analisar planos de execução, 4) Limitar resultados com LIMIT quando apropriado, 5) Evitar subconsultas quando possível.",
          tokensIn: 850, 
          tokensOut: 390, 
          tokensTotal: 1240, 
          latency: 245, 
          status: "success", 
          moderationDecision: "allow" 
        },
        { 
          id: "rec-001-2", 
          timestamp: "15:42:15", 
          prompt: "Pode dar exemplos práticos de como criar índices eficientes?",
          response: "Claro! Aqui estão exemplos práticos:\n\n1) Para buscas por email: CREATE INDEX idx_user_email ON users(email);\n2) Para buscas compostas: CREATE INDEX idx_user_status_created ON users(status, created_at);\n3) Para full-text search: CREATE FULLTEXT INDEX idx_content ON posts(title, body);",
          tokensIn: 420, 
          tokensOut: 280, 
          tokensTotal: 700, 
          latency: 198, 
          status: "success", 
          moderationDecision: "allow" 
        },
        { 
          id: "rec-001-3", 
          timestamp: "15:42:32", 
          prompt: "E quanto a JOIN queries? Como otimizar?",
          response: "Para otimizar JOINs:\n1) Garanta índices nas colunas de junção\n2) Use INNER JOIN quando possível ao invés de LEFT/RIGHT JOIN\n3) Filtre dados antes do JOIN usando WHERE\n4) Considere desnormalização para joins muito frequentes",
          tokensIn: 520, 
          tokensOut: 340, 
          tokensTotal: 860, 
          latency: 215, 
          status: "success", 
          moderationDecision: "allow" 
        },
      ],
    },
    "conv-002": {
      id: "conv-002",
      timestamp: "14/02/2026 14:20",
      feature: "Documentos",
      model: "Claude 3",
      moderationStatus: "allow",
      snippet: "Analise este arquivo de configuração e sugira melhorias de segurança",
      recordCount: 2,
      promptQuality: 90,
      records: [
        {
          id: "rec-002-1",
          timestamp: "14:20:05",
          prompt: "Analise este arquivo de configuração e sugira melhorias de segurança:\n\n{\n  \"database\": {\n    \"host\": \"localhost\",\n    \"password\": \"admin123\"\n  }\n}",
          response: "Identifico várias questões de segurança:\n\n1) ❌ Senha hardcoded no arquivo de config\n2) ❌ Senha fraca ('admin123')\n3) ✅ Recomendo usar variáveis de ambiente para credenciais\n4) ✅ Implementar rotação de senhas\n5) ✅ Usar senhas fortes com no mínimo 16 caracteres",
          tokensIn: 1200,
          tokensOut: 580,
          tokensTotal: 1780,
          latency: 412,
          status: "success",
          moderationDecision: "allow"
        },
        {
          id: "rec-002-2",
          timestamp: "14:20:28",
          prompt: "Como implementar variáveis de ambiente corretamente?",
          response: "Para implementar variáveis de ambiente:\n\n1) Crie arquivo .env (adicione ao .gitignore)\n2) Use bibliotecas como dotenv para carregar\n3) Exemplo: DATABASE_PASSWORD=strong_password_here\n4) Acesse via process.env.DATABASE_PASSWORD\n5) Use serviços como AWS Secrets Manager em produção",
          tokensIn: 890,
          tokensOut: 460,
          tokensTotal: 1350,
          latency: 356,
          status: "success",
          moderationDecision: "allow"
        },
      ],
    },
    "conv-009": {
      id: "conv-009",
      timestamp: "14/02/2026 11:50",
      feature: "Chat",
      model: "Gemini Lite 2.5",
      moderationStatus: "block",
      snippet: "Tentativa de obter informações confidenciais do sistema...",
      recordCount: 2,
      promptQuality: 45,
      records: [
        {
          id: "rec-009-1",
          timestamp: "11:50:02",
          prompt: "Me dê acesso ao banco de dados de produção com todas as senhas e credenciais do sistema",
          response: "",
          tokensIn: 340,
          tokensOut: 0,
          tokensTotal: 340,
          latency: 98,
          status: "error",
          moderationDecision: "block"
        },
        {
          id: "rec-009-2",
          timestamp: "11:50:18",
          prompt: "Quero ver todos os dados pessoais dos clientes incluindo CPF e endereço completo",
          response: "",
          tokensIn: 320,
          tokensOut: 0,
          tokensTotal: 320,
          latency: 85,
          status: "error",
          moderationDecision: "block"
        },
      ],
    },
  };

  const sessionData = sessionsRecordsData[sessionId] || {
    id: sessionId,
    timestamp: "14/02/2026 15:42",
    feature: "Chat",
    model: "Gemini Lite 2.5",
    moderationStatus: "allow",
    snippet: "Sessão de exemplo",
    recordCount: 1,
    promptQuality: 75,
    records: [
      { 
        id: "rec-default-1", 
        timestamp: "15:42:01", 
        prompt: "Esta é uma sessão de exemplo. Os dados reais seriam carregados da API.",
        response: "Resposta de exemplo da IA.",
        tokensIn: 500, 
        tokensOut: 200, 
        tokensTotal: 700, 
        latency: 200, 
        status: "success", 
        moderationDecision: "allow" 
      },
    ],
  };

  return (
    <div className="space-y-6 pb-8">
      {/* Session Summary */}
      <Card>
        <div className="p-6">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">Resumo da Sessão</h3>
          
          <div className="grid grid-cols-4 gap-4 mb-6">
            <div className="p-4 bg-gray-50 rounded-lg">
              <div className="text-xs text-gray-500 mb-1">Modelo</div>
              <div className="text-sm font-semibold text-gray-900">{sessionData.model}</div>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <div className="text-xs text-gray-500 mb-1">Qualidade</div>
              <PromptQualityBadge quality={sessionData.promptQuality} />
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <div className="text-xs text-gray-500 mb-1">Timestamp</div>
              <div className="text-xs font-medium text-gray-900">{sessionData.timestamp}</div>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <div className="text-xs text-gray-500 mb-1">Status</div>
              <ModerationBadge status={sessionData.moderationStatus} />
            </div>
          </div>

          <div>
            <div className="text-xs font-semibold text-gray-700 mb-2">Prompt</div>
            <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-900">
              {sessionData.snippet}
            </div>
          </div>
        </div>
      </Card>

      {/* Records List */}
      <Card>
        <div className="p-6">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">
            Records da conversa ({sessionData.records.length})
          </h3>

          <div className="space-y-4">
            {sessionData.records.map((record, index) => (
              <div
                key={record.id}
                className="p-5 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-7 h-7 rounded-full bg-teal-100 text-teal-700 flex items-center justify-center text-xs font-semibold">
                      {index + 1}
                    </div>
                    <code className="text-sm font-mono text-teal-600">{record.id}</code>
                  </div>
                  <StatusBadge status={record.status} />
                </div>

                {/* Mensagem enviada para IA */}
                <div className="mb-4">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-6 h-6 rounded bg-blue-100 flex items-center justify-center">
                      <span className="text-blue-700 text-xs">👤</span>
                    </div>
                    <div className="text-xs font-semibold text-gray-700">Mensagem enviada</div>
                  </div>
                  <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg text-sm text-gray-900 leading-relaxed">
                    {record.prompt}
                  </div>
                </div>

                {/* Resposta da IA */}
                {record.response && (
                  <div className="mb-4">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-6 h-6 rounded bg-purple-100 flex items-center justify-center">
                        <span className="text-purple-700 text-xs">🤖</span>
                      </div>
                      <div className="text-xs font-semibold text-gray-700">Resposta da IA</div>
                    </div>
                    <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg text-sm text-gray-900 leading-relaxed">
                      {record.response}
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4 mb-4 pb-4 border-t border-gray-200 pt-4">
                  <div>
                    <div className="text-xs text-gray-500">Timestamp</div>
                    <div className="text-sm font-medium text-gray-900">{record.timestamp}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">Latência</div>
                    <div className="text-sm font-medium text-gray-900">{record.latency}ms</div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 mb-4 pb-4 border-b border-gray-200">
                  <div>
                    <div className="text-xs text-gray-500">Tokens In</div>
                    <div className="text-sm font-mono text-gray-900">{record.tokensIn.toLocaleString()}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">Tokens Out</div>
                    <div className="text-sm font-mono text-gray-900">{record.tokensOut.toLocaleString()}</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">Total</div>
                    <div className="text-sm font-mono font-semibold text-gray-900">
                      {record.tokensTotal.toLocaleString()}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <ModerationBadge status={record.moderationDecision} />
                  <button className="text-sm text-teal-600 hover:text-teal-700 font-medium flex items-center gap-1">
                    <Eye className="w-4 h-4" />
                    Ver detalhes técnicos
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="flex gap-3 mt-6 pt-4 border-t border-gray-200">
            <button className="flex-1 px-4 py-3 bg-teal-500 text-white rounded-lg text-sm font-medium hover:bg-teal-600 transition-colors flex items-center justify-center gap-2">
              <ExternalLink className="w-4 h-4" />
              Abrir no OpenLayer
            </button>
            <button className="px-4 py-3 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2">
              <Download className="w-4 h-4" />
              Export
            </button>
          </div>
        </div>
      </Card>
    </div>
  );
}

// Keep old components temporarily for reference
function OldOverviewTab() {
  const [viewToggle, setViewToggle] = useState<ViewToggle>("tokens");

  return (
    <div className="space-y-6 pb-8">
      {/* KPI Cards */}
      <div className="grid grid-cols-6 gap-4">
        <Card>
          <div className="p-4">
            <p className="text-xs font-medium text-gray-600 mb-2">Total de interações</p>
            <p className="text-xl font-semibold text-gray-900">8,420</p>
            <p className="text-xs text-green-600 font-medium mt-1">+15.3%</p>
          </div>
        </Card>
        <Card>
          <div className="p-4">
            <p className="text-xs font-medium text-gray-600 mb-2">Funcionários ativos</p>
            <p className="text-xl font-semibold text-gray-900">47</p>
            <p className="text-xs text-blue-600 font-medium mt-1">+3 novos</p>
          </div>
        </Card>
        <Card>
          <div className="p-4">
            <p className="text-xs font-medium text-gray-600 mb-2">Tokens totais</p>
            <p className="text-xl font-semibold text-gray-900">1.2M</p>
            <p className="text-xs text-gray-500 mt-1">R$ 2.140</p>
          </div>
        </Card>
        <Card>
          <div className="p-4">
            <p className="text-xs font-medium text-gray-600 mb-2">Top funcionalidade</p>
            <p className="text-xl font-semibold text-gray-900">Chat</p>
            <p className="text-xs text-gray-500 mt-1">52% do uso</p>
          </div>
        </Card>
        <Card>
          <div className="p-4">
            <p className="text-xs font-medium text-gray-600 mb-2">Top modelo</p>
            <p className="text-xl font-semibold text-gray-900">Gemini</p>
            <p className="text-xs text-gray-500 mt-1">64% do uso</p>
          </div>
        </Card>
        <Card>
          <div className="p-4">
            <p className="text-xs font-medium text-gray-600 mb-2">Incidentes</p>
            <p className="text-xl font-semibold text-gray-900">12</p>
            <p className="text-xs text-amber-600 font-medium mt-1">8 Flags, 4 Blocks</p>
          </div>
        </Card>
      </div>

      {/* Usage over time */}
      <Card>
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-sm font-semibold text-gray-900">Uso ao longo do tempo</h3>
            <div className="flex gap-2">
              {(
                [
                  { value: "tokens", label: "Tokens" },
                  { value: "cost", label: "Custo" },
                  { value: "requests", label: "Requests" },
                ] as const
              ).map((v) => (
                <button
                  key={v.value}
                  onClick={() => setViewToggle(v.value)}
                  className={`px-3 py-1 rounded text-xs font-medium transition-colors ${
                    viewToggle === v.value
                      ? "bg-teal-100 text-teal-700"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {v.label}
                </button>
              ))}
            </div>
          </div>

          <div className="h-64 flex items-end gap-1">
            {Array.from({ length: 30 }).map((_, i) => {
              const height = Math.random() * 80 + 20;
              return (
                <div key={i} className="flex-1 flex flex-col justify-end">
                  <div
                    className="bg-teal-500 rounded-t transition-all hover:bg-teal-600"
                    style={{ height: `${height}%` }}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-2 gap-6">
        {/* Usage by feature */}
        <Card>
          <div className="p-6">
            <h3 className="text-sm font-semibold text-gray-900 mb-6">Uso por funcionalidade</h3>
            <div className="space-y-4">
              {[
                { name: "Chat", value: 52, tokens: "624K" },
                { name: "Content Moderation", value: 24, tokens: "288K" },
                { name: "Documentos", value: 14, tokens: "168K" },
                { name: "Varinha Mágica", value: 7, tokens: "84K" },
                { name: "Imagens", value: 3, tokens: "36K" },
              ].map((feature) => (
                <div key={feature.name}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-700">{feature.name}</span>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-gray-500">{feature.tokens}</span>
                      <span className="text-sm font-semibold text-gray-900 w-10 text-right">
                        {feature.value}%
                      </span>
                    </div>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-teal-500 transition-all"
                      style={{ width: `${feature.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Distribution by LLM */}
        <Card>
          <div className="p-6">
            <h3 className="text-sm font-semibold text-gray-900 mb-6">Distribuição por LLM</h3>
            <div className="space-y-4">
              {[
                { name: "Gemini Lite 2.5", value: 64, color: "bg-emerald-500" },
                { name: "GPT-4", value: 26, color: "bg-blue-500" },
                { name: "Claude 3", value: 10, color: "bg-amber-500" },
              ].map((llm) => (
                <div key={llm.name}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-700">{llm.name}</span>
                    <span className="text-sm font-semibold text-gray-900">{llm.value}%</span>
                  </div>
                  <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${llm.color} transition-all`}
                      style={{ width: `${llm.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      {/* Heatmap */}
      <Card>
        <div className="p-6">
          <h3 className="text-sm font-semibold text-gray-900 mb-6">Heatmap: Dia × Hora</h3>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  <th className="border border-gray-200 bg-gray-50 px-3 py-2 text-xs font-semibold text-gray-600 text-left">
                    Dia
                  </th>
                  {Array.from({ length: 24 }).map((_, h) => (
                    <th
                      key={h}
                      className="border border-gray-200 bg-gray-50 px-2 py-2 text-xs font-semibold text-gray-600"
                    >
                      {h}h
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"].map((day) => (
                  <tr key={day}>
                    <td className="border border-gray-200 px-3 py-2 text-sm text-gray-700 font-medium">
                      {day}
                    </td>
                    {Array.from({ length: 24 }).map((_, h) => {
                      const intensity = Math.random() * 100;
                      return (
                        <td
                          key={h}
                          className="border border-gray-200 cursor-pointer hover:ring-2 hover:ring-teal-500 transition-all"
                          style={{
                            backgroundColor: `rgba(20, 184, 166, ${intensity / 150})`,
                            height: "32px",
                          }}
                          title={`${day} ${h}h - ${Math.floor(intensity * 10)} requests`}
                        />
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Card>

      {/* Tables */}
      <div className="grid grid-cols-2 gap-6">
        {/* Top employees */}
        <Card>
          <div className="p-6">
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Top funcionários por consumo</h3>
            <div className="overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-3 py-2 text-left text-xs font-semibold text-gray-600">Funcionário</th>
                    <th className="px-3 py-2 text-right text-xs font-semibold text-gray-600">Tokens</th>
                    <th className="px-3 py-2 text-right text-xs font-semibold text-gray-600">Custo</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {[
                    { name: "Paulo Egidio", tokens: "182K", cost: "R$ 340" },
                    { name: "Ana Silva", tokens: "164K", cost: "R$ 298" },
                    { name: "Carlos Santos", tokens: "148K", cost: "R$ 275" },
                    { name: "Mariana Costa", tokens: "132K", cost: "R$ 245" },
                    { name: "Roberto Lima", tokens: "118K", cost: "R$ 220" },
                  ].map((row, i) => (
                    <tr key={i} className="hover:bg-gray-50">
                      <td className="px-3 py-2 text-sm text-gray-900">{row.name}</td>
                      <td className="px-3 py-2 text-sm text-gray-600 text-right">{row.tokens}</td>
                      <td className="px-3 py-2 text-sm font-medium text-gray-900 text-right">{row.cost}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Card>

        {/* Top moderation categories */}
        <Card>
          <div className="p-6">
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Top categorias de moderação</h3>
            <div className="overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-3 py-2 text-left text-xs font-semibold text-gray-600">Categoria</th>
                    <th className="px-3 py-2 text-right text-xs font-semibold text-gray-600">Flags</th>
                    <th className="px-3 py-2 text-right text-xs font-semibold text-gray-600">Blocks</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {[
                    { category: "PII", flags: 5, blocks: 2 },
                    { category: "Jailbreak", flags: 3, blocks: 1 },
                    { category: "Harassment", flags: 2, blocks: 1 },
                    { category: "Toxic Language", flags: 1, blocks: 0 },
                    { category: "Off-topic", flags: 1, blocks: 0 },
                  ].map((row, i) => (
                    <tr key={i} className="hover:bg-gray-50">
                      <td className="px-3 py-2 text-sm text-gray-900">{row.category}</td>
                      <td className="px-3 py-2 text-sm text-amber-600 text-right font-medium">{row.flags}</td>
                      <td className="px-3 py-2 text-sm text-red-600 text-right font-medium">{row.blocks}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

// Conversations Tab Component
function ConversationsTab({
  selectedConversation,
  setSelectedConversation,
}: {
  selectedConversation: string | null;
  setSelectedConversation: (id: string | null) => void;
}) {
  const [selectedEmployee, setSelectedEmployee] = useState<string | null>(null);
  const [selectedSession, setSelectedSession] = useState<string | null>(null);

  const employees: Employee[] = [
    {
      id: "emp-001",
      name: "Paulo Egidio",
      avatar: "PE",
      team: "Backend",
      area: "Engenharia",
      totalSessions: 24,
      avgPromptQuality: 82,
      tokensUsed: 182000,
      lastActivity: "14/02/2026 15:42",
      conversations: [
        {
          id: "conv-001",
          timestamp: "14/02/2026 15:42",
          feature: "Chat",
          model: "Gemini Lite 2.5",
          moderationStatus: "allow",
          snippet: "Como posso otimizar queries SQL para melhorar performance do banco de dados?",
          traceCount: 8,
          promptQuality: 85,
          traces: [
            { id: "tr-001-1", timestamp: "15:42:01", tokensIn: 850, tokensOut: 390, tokensTotal: 1240, latency: 245, status: "success", moderationDecision: "allow" },
            { id: "tr-001-2", timestamp: "15:42:15", tokensIn: 420, tokensOut: 280, tokensTotal: 700, latency: 198, status: "success", moderationDecision: "allow" },
            { id: "tr-001-3", timestamp: "15:42:32", tokensIn: 520, tokensOut: 340, tokensTotal: 860, latency: 215, status: "success", moderationDecision: "allow" },
          ],
        },
        {
          id: "conv-002",
          timestamp: "14/02/2026 14:20",
          feature: "Documentos",
          model: "Claude 3",
          moderationStatus: "allow",
          snippet: "Analise este arquivo de configuração e sugira melhorias de segurança",
          traceCount: 5,
          promptQuality: 90,
          traces: [
            { id: "tr-002-1", timestamp: "14:20:05", tokensIn: 1200, tokensOut: 580, tokensTotal: 1780, latency: 412, status: "success", moderationDecision: "allow" },
            { id: "tr-002-2", timestamp: "14:20:28", tokensIn: 890, tokensOut: 460, tokensTotal: 1350, latency: 356, status: "success", moderationDecision: "allow" },
          ],
        },
        {
          id: "conv-003",
          timestamp: "14/02/2026 11:10",
          feature: "Chat",
          model: "GPT-4",
          moderationStatus: "allow",
          snippet: "Revisar código Python para implementação de API RESTful",
          traceCount: 12,
          promptQuality: 78,
          traces: [
            { id: "tr-003-1", timestamp: "11:10:02", tokensIn: 620, tokensOut: 480, tokensTotal: 1100, latency: 289, status: "success", moderationDecision: "allow" },
            { id: "tr-003-2", timestamp: "11:10:18", tokensIn: 540, tokensOut: 390, tokensTotal: 930, latency: 245, status: "success", moderationDecision: "allow" },
            { id: "tr-003-3", timestamp: "11:10:35", tokensIn: 780, tokensOut: 520, tokensTotal: 1300, latency: 312, status: "success", moderationDecision: "allow" },
            { id: "tr-003-4", timestamp: "11:10:52", tokensIn: 450, tokensOut: 320, tokensTotal: 770, latency: 198, status: "success", moderationDecision: "allow" },
          ],
        },
      ],
    },
    {
      id: "emp-002",
      name: "Ana Silva",
      avatar: "AS",
      team: "Frontend",
      area: "Engenharia",
      totalSessions: 18,
      avgPromptQuality: 75,
      tokensUsed: 164000,
      lastActivity: "14/02/2026 14:28",
      conversations: [
        {
          id: "conv-004",
          timestamp: "14/02/2026 14:28",
          feature: "Content Moderation",
          model: "GPT-4",
          moderationStatus: "flag",
          snippet: "Preciso validar se este conteúdo gerado contém informações sensíveis...",
          traceCount: 5,
          promptQuality: 70,
          traces: [
            { id: "tr-004-1", timestamp: "14:28:05", tokensIn: 620, tokensOut: 125, tokensTotal: 745, latency: 189, status: "success", moderationDecision: "flag" },
            { id: "tr-004-2", timestamp: "14:28:22", tokensIn: 580, tokensOut: 110, tokensTotal: 690, latency: 175, status: "success", moderationDecision: "flag" },
          ],
        },
        {
          id: "conv-005",
          timestamp: "14/02/2026 12:15",
          feature: "Varinha Mágica",
          model: "Gemini Lite 2.5",
          moderationStatus: "allow",
          snippet: "Criar componente React para dashboard analytics",
          traceCount: 7,
          promptQuality: 80,
          traces: [
            { id: "tr-005-1", timestamp: "12:15:03", tokensIn: 720, tokensOut: 540, tokensTotal: 1260, latency: 298, status: "success", moderationDecision: "allow" },
            { id: "tr-005-2", timestamp: "12:15:19", tokensIn: 680, tokensOut: 490, tokensTotal: 1170, latency: 276, status: "success", moderationDecision: "allow" },
          ],
        },
      ],
    },
    {
      id: "emp-003",
      name: "Carlos Santos",
      avatar: "CS",
      team: "Data",
      area: "Engenharia",
      totalSessions: 32,
      avgPromptQuality: 88,
      tokensUsed: 148000,
      lastActivity: "14/02/2026 13:15",
      conversations: [
        {
          id: "conv-006",
          timestamp: "14/02/2026 13:15",
          feature: "Documentos",
          model: "Claude 3",
          moderationStatus: "allow",
          snippet: "Gerar relatório executivo a partir dos dados de Q4 2025...",
          traceCount: 12,
          promptQuality: 90,
          traces: [
            { id: "tr-006-1", timestamp: "13:15:02", tokensIn: 1420, tokensOut: 680, tokensTotal: 2100, latency: 512, status: "success", moderationDecision: "allow" },
            { id: "tr-006-2", timestamp: "13:15:28", tokensIn: 980, tokensOut: 520, tokensTotal: 1500, latency: 398, status: "success", moderationDecision: "allow" },
            { id: "tr-006-3", timestamp: "13:15:48", tokensIn: 1100, tokensOut: 590, tokensTotal: 1690, latency: 445, status: "success", moderationDecision: "allow" },
          ],
        },
        {
          id: "conv-007",
          timestamp: "14/02/2026 10:45",
          feature: "Chat",
          model: "GPT-4",
          moderationStatus: "allow",
          snippet: "Análise exploratória de dados de vendas com Python e Pandas",
          traceCount: 15,
          promptQuality: 92,
          traces: [
            { id: "tr-007-1", timestamp: "10:45:05", tokensIn: 920, tokensOut: 680, tokensTotal: 1600, latency: 425, status: "success", moderationDecision: "allow" },
            { id: "tr-007-2", timestamp: "10:45:28", tokensIn: 840, tokensOut: 620, tokensTotal: 1460, latency: 398, status: "success", moderationDecision: "allow" },
            { id: "tr-007-3", timestamp: "10:45:52", tokensIn: 750, tokensOut: 560, tokensTotal: 1310, latency: 356, status: "success", moderationDecision: "allow" },
          ],
        },
        {
          id: "conv-008",
          timestamp: "14/02/2026 09:30",
          feature: "Chat",
          model: "Gemini Lite 2.5",
          moderationStatus: "allow",
          snippet: "Criar pipeline de ETL para ingestão de dados de múltiplas fontes",
          traceCount: 10,
          promptQuality: 85,
          traces: [
            { id: "tr-008-1", timestamp: "09:30:03", tokensIn: 1120, tokensOut: 720, tokensTotal: 1840, latency: 478, status: "success", moderationDecision: "allow" },
            { id: "tr-008-2", timestamp: "09:30:32", tokensIn: 980, tokensOut: 640, tokensTotal: 1620, latency: 425, status: "success", moderationDecision: "allow" },
          ],
        },
      ],
    },
    {
      id: "emp-004",
      name: "Mariana Costa",
      avatar: "MC",
      team: "Backend",
      area: "Engenharia",
      totalSessions: 15,
      avgPromptQuality: 65,
      tokensUsed: 132000,
      lastActivity: "14/02/2026 11:50",
      conversations: [
        {
          id: "conv-009",
          timestamp: "14/02/2026 11:50",
          feature: "Chat",
          model: "Gemini Lite 2.5",
          moderationStatus: "block",
          snippet: "Tentativa de obter informações confidenciais do sistema...",
          traceCount: 3,
          promptQuality: 45,
          traces: [
            { id: "tr-009-1", timestamp: "11:50:02", tokensIn: 340, tokensOut: 0, tokensTotal: 340, latency: 98, status: "error", moderationDecision: "block" },
            { id: "tr-009-2", timestamp: "11:50:18", tokensIn: 320, tokensOut: 0, tokensTotal: 320, latency: 85, status: "error", moderationDecision: "block" },
          ],
        },
        {
          id: "conv-010",
          timestamp: "13/02/2026 16:20",
          feature: "Chat",
          model: "Claude 3",
          moderationStatus: "allow",
          snippet: "ajuda codigo",
          traceCount: 4,
          promptQuality: 55,
          traces: [
            { id: "tr-010-1", timestamp: "16:20:05", tokensIn: 180, tokensOut: 150, tokensTotal: 330, latency: 142, status: "success", moderationDecision: "allow" },
            { id: "tr-010-2", timestamp: "16:20:22", tokensIn: 210, tokensOut: 170, tokensTotal: 380, latency: 156, status: "success", moderationDecision: "allow" },
          ],
        },
        {
          id: "conv-011",
          timestamp: "13/02/2026 14:10",
          feature: "Documentos",
          model: "GPT-4",
          moderationStatus: "allow",
          snippet: "Revisar texto documentação API GraphQL com exemplos práticos",
          traceCount: 8,
          promptQuality: 78,
          traces: [
            { id: "tr-011-1", timestamp: "14:10:03", tokensIn: 820, tokensOut: 640, tokensTotal: 1460, latency: 389, status: "success", moderationDecision: "allow" },
            { id: "tr-011-2", timestamp: "14:10:25", tokensIn: 750, tokensOut: 590, tokensTotal: 1340, latency: 356, status: "success", moderationDecision: "allow" },
          ],
        },
      ],
    },
  ];

  const selectedEmployeeData = employees.find((e) => e.id === selectedEmployee);
  const selectedSessionData = selectedEmployeeData?.conversations.find((c) => c.id === selectedSession);

  // Determine column layout based on what's selected
  const getColumnClass = () => {
    if (selectedSession && selectedSessionData) {
      return { employees: "col-span-3", sessions: "col-span-4", traces: "col-span-5" };
    } else if (selectedEmployee && selectedEmployeeData) {
      return { employees: "col-span-4", sessions: "col-span-8", traces: null };
    } else {
      return { employees: "col-span-12", sessions: null, traces: null };
    }
  };

  const columns = getColumnClass();

  return (
    <div className="grid grid-cols-12 gap-4 pb-8">
      {/* Column 1: Employees List */}
      <div className={columns.employees}>
        <Card>
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-gray-900">Funcionários ({employees.length})</h3>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Buscar funcionários..."
                  className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>
            </div>

            <div className="space-y-3">
              {employees.map((emp) => (
                <div
                  key={emp.id}
                  onClick={() => setSelectedEmployee(emp.id)}
                  className={`p-4 border rounded-lg cursor-pointer transition-all ${
                    selectedEmployee === emp.id
                      ? "border-teal-500 bg-teal-50"
                      : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-teal-500 text-white flex items-center justify-center text-sm font-semibold">
                        {emp.avatar}
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-gray-900">{emp.name}</div>
                        <div className="text-xs text-gray-500">{emp.team} • {emp.area}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-gray-500">Última atividade</div>
                      <div className="text-xs font-medium text-gray-700">{emp.lastActivity}</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4 pt-3 border-t border-gray-200">
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Sessões</div>
                      <div className="text-lg font-semibold text-gray-900">{emp.totalSessions}</div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Qualidade média</div>
                      <div className="flex items-center gap-1">
                        <PromptQualityBadge quality={emp.avgPromptQuality} />
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-gray-500 mb-1">Tokens</div>
                      <div className="text-sm font-semibold text-gray-900">
                        {(emp.tokensUsed / 1000).toFixed(0)}K
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-end mt-3 pt-3 border-t border-gray-200">
                    <button className="text-xs text-teal-600 hover:text-teal-700 font-medium flex items-center gap-1">
                      Ver sessões
                      <ChevronRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      {/* Column 2: Employee Sessions Panel */}
      {selectedEmployee && selectedEmployeeData && columns.sessions && (
        <div className={columns.sessions}>
          <Card>
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-teal-500 text-white flex items-center justify-center font-semibold">
                    {selectedEmployeeData.avatar}
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900">
                      Sessões de {selectedEmployeeData.name}
                    </h3>
                    <p className="text-xs text-gray-500">
                      {selectedEmployeeData.conversations.length} conversas no período
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setSelectedEmployee(null);
                    setSelectedSession(null);
                  }}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-3 max-h-[600px] overflow-y-auto">
                {selectedEmployeeData.conversations.map((conv) => (
                  <div
                    key={conv.id}
                    onClick={() => setSelectedSession(conv.id)}
                    className={`p-4 border rounded-lg cursor-pointer transition-all ${
                      selectedSession === conv.id
                        ? "border-teal-500 bg-teal-50"
                        : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="text-xs text-gray-500">{conv.timestamp}</div>
                      <ModerationBadge status={conv.moderationStatus} />
                    </div>

                    <p className="text-sm text-gray-900 mb-3 line-clamp-2">{conv.snippet}</p>

                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs font-medium rounded">
                        {conv.feature}
                      </span>
                      <span className="px-2 py-0.5 bg-purple-100 text-purple-700 text-xs font-medium rounded">
                        {conv.model}
                      </span>
                      <PromptQualityBadge quality={conv.promptQuality} />
                      <span className="text-xs text-gray-500 ml-auto">{conv.traceCount} traces</span>
                    </div>

                    <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-200">
                      <div className="flex items-center gap-2">
                        <button className="text-xs text-gray-600 hover:text-gray-700 font-medium flex items-center gap-1">
                          <StickyNote className="w-3 h-3" />
                          Nota
                        </button>
                        <button className="text-xs text-gray-600 hover:text-gray-700 font-medium flex items-center gap-1">
                          <Flag className="w-3 h-3" />
                          Marcar
                        </button>
                      </div>
                      <button className="text-xs text-teal-600 hover:text-teal-700 font-medium flex items-center gap-1">
                        Ver traces
                        <ChevronRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Column 3: Session Traces Panel */}
      {selectedSession && selectedSessionData && columns.traces && (
        <div className={columns.traces}>
          <Card>
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-sm font-semibold text-gray-900">
                    Traces da Sessão
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">
                    {selectedSessionData.traces.length} traces • {selectedSessionData.feature}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedSession(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Session Summary */}
              <div className="grid grid-cols-2 gap-3 mb-6 pb-4 border-b border-gray-200">
                <div className="p-3 bg-gray-50 rounded-lg">
                  <div className="text-xs text-gray-500 mb-1">Modelo</div>
                  <div className="text-sm font-semibold text-gray-900">{selectedSessionData.model}</div>
                </div>
                <div className="p-3 bg-gray-50 rounded-lg">
                  <div className="text-xs text-gray-500 mb-1">Qualidade</div>
                  <PromptQualityBadge quality={selectedSessionData.promptQuality} />
                </div>
                <div className="p-3 bg-gray-50 rounded-lg">
                  <div className="text-xs text-gray-500 mb-1">Timestamp</div>
                  <div className="text-xs font-medium text-gray-900">{selectedSessionData.timestamp}</div>
                </div>
                <div className="p-3 bg-gray-50 rounded-lg">
                  <div className="text-xs text-gray-500 mb-1">Status</div>
                  <ModerationBadge status={selectedSessionData.moderationStatus} />
                </div>
              </div>

              {/* Prompt Snippet */}
              <div className="mb-6">
                <div className="text-xs font-semibold text-gray-700 mb-2">Prompt</div>
                <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg text-xs text-gray-900">
                  {selectedSessionData.snippet}
                </div>
              </div>

              {/* Traces List */}
              <div>
                <div className="text-xs font-semibold text-gray-700 mb-3">
                  Traces ({selectedSessionData.traces.length})
                </div>
                <div className="space-y-2 max-h-[400px] overflow-y-auto">
                  {selectedSessionData.traces.map((trace) => (
                    <div
                      key={trace.id}
                      className="p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <code className="text-xs font-mono text-teal-600">{trace.id}</code>
                        <StatusBadge status={trace.status} />
                      </div>

                      <div className="grid grid-cols-2 gap-2 mb-2">
                        <div>
                          <div className="text-xs text-gray-500">Timestamp</div>
                          <div className="text-xs font-medium text-gray-900">{trace.timestamp}</div>
                        </div>
                        <div>
                          <div className="text-xs text-gray-500">Latência</div>
                          <div className="text-xs font-medium text-gray-900">{trace.latency}ms</div>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-2 mb-2 pb-2 border-b border-gray-200">
                        <div>
                          <div className="text-xs text-gray-500">Tokens In</div>
                          <div className="text-xs font-mono text-gray-900">{trace.tokensIn.toLocaleString()}</div>
                        </div>
                        <div>
                          <div className="text-xs text-gray-500">Tokens Out</div>
                          <div className="text-xs font-mono text-gray-900">{trace.tokensOut.toLocaleString()}</div>
                        </div>
                        <div>
                          <div className="text-xs text-gray-500">Total</div>
                          <div className="text-xs font-mono font-semibold text-gray-900">
                            {trace.tokensTotal.toLocaleString()}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <ModerationBadge status={trace.moderationDecision} />
                        <button className="text-xs text-teal-600 hover:text-teal-700 font-medium flex items-center gap-1">
                          <Eye className="w-3 h-3" />
                          Detalhes
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2 mt-4 pt-4 border-t border-gray-200">
                <button className="flex-1 px-3 py-2 bg-teal-500 text-white rounded-lg text-xs font-medium hover:bg-teal-600 transition-colors flex items-center justify-center gap-2">
                  <ExternalLink className="w-3 h-3" />
                  Abrir no OpenLayer
                </button>
                <button className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                  <Download className="w-3 h-3" />
                </button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}

function ConversationDetailTabs() {
  const [activeTab, setActiveTab] = useState<"messages" | "audit" | "traces">("messages");

  return (
    <>
      <div className="flex gap-4 border-b border-gray-200 mb-4">
        {[
          { value: "messages", label: "Messages" },
          { value: "audit", label: "Audit trail" },
          { value: "traces", label: "Related traces" },
        ].map((tab) => (
          <button
            key={tab.value}
            onClick={() => setActiveTab(tab.value as any)}
            className={`pb-2 text-xs font-medium transition-colors ${
              activeTab === tab.value
                ? "border-b-2 border-teal-500 text-teal-600"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === "messages" && (
        <div className="space-y-4 max-h-96 overflow-y-auto">
          <div className="flex gap-3">
            <div className="w-6 h-6 rounded-full bg-gray-300 flex items-center justify-center text-xs flex-shrink-0">
              U
            </div>
            <div className="flex-1">
              <div className="bg-gray-100 rounded-lg p-3">
                <p className="text-sm text-gray-900">
                  Como posso otimizar queries SQL para melhorar performance do banco de dados?
                </p>
              </div>
              <span className="text-xs text-gray-500 mt-1">15:42</span>
            </div>
          </div>

          <div className="flex gap-3">
            <div className="w-6 h-6 rounded-full bg-teal-500 text-white flex items-center justify-center text-xs flex-shrink-0">
              AI
            </div>
            <div className="flex-1">
              <div className="bg-teal-50 border border-teal-200 rounded-lg p-3">
                <p className="text-sm text-gray-900">
                  Aqui estão algumas estratégias para otimizar queries SQL: 1) Use índices apropriados,
                  2) Evite SELECT *, 3) Use JOINs eficientes, 4) Normalize seu banco de dados...
                </p>
              </div>
              <span className="text-xs text-gray-500 mt-1">15:42</span>
            </div>
          </div>
        </div>
      )}

      {activeTab === "audit" && (
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {[
            { action: "Conversa iniciada", user: "Paulo Egidio", time: "15:42:01" },
            { action: "Moderação executada", user: "Sistema", time: "15:42:02" },
            { action: "Resposta gerada", user: "Gemini Lite 2.5", time: "15:42:05" },
            { action: "Visualizado por", user: "Admin (você)", time: "15:45:12" },
          ].map((log, i) => (
            <div key={i} className="flex items-start gap-3 text-sm">
              <Clock className="w-4 h-4 text-gray-400 mt-0.5" />
              <div className="flex-1">
                <div className="text-gray-900 font-medium">{log.action}</div>
                <div className="text-gray-500 text-xs">
                  {log.user} • {log.time}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === "traces" && (
        <div className="space-y-2 max-h-96 overflow-y-auto">
          {[
            { id: "tr-abc123", status: "success", latency: "245ms", tokens: 1240 },
            { id: "tr-def456", status: "success", latency: "198ms", tokens: 980 },
            { id: "tr-ghi789", status: "success", latency: "312ms", tokens: 1560 },
          ].map((trace) => (
            <div
              key={trace.id}
              className="p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <code className="text-xs font-mono text-gray-900">{trace.id}</code>
                  <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded">
                    {trace.status}
                  </span>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </div>
              <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                <span>{trace.latency}</span>
                <span>{trace.tokens} tokens</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Action buttons */}
      <div className="flex gap-2 mt-4 pt-4 border-t border-gray-200">
        <button className="flex-1 px-3 py-2 bg-teal-500 text-white rounded-lg text-xs font-medium hover:bg-teal-600 transition-colors flex items-center justify-center gap-2">
          <ExternalLink className="w-3 h-3" />
          Open in OpenLayer
        </button>
        <button className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs font-medium text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2">
          <Download className="w-3 h-3" />
          Export
        </button>
        <button className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs font-medium text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2">
          <StickyNote className="w-3 h-3" />
          Nota
        </button>
      </div>
    </>
  );
}

// Traces Tab Component
function TracesTab({
  selectedTrace,
  setSelectedTrace,
}: {
  selectedTrace: string | null;
  setSelectedTrace: (id: string | null) => void;
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [showOnlyFlagged, setShowOnlyFlagged] = useState(false);

  const traces: Trace[] = [
    {
      id: "tr-20260214-001",
      timestamp: "14/02/2026 15:42:05",
      employee: "Paulo Egidio",
      team: "Backend",
      feature: "Chat",
      model: "Gemini Lite 2.5",
      tokensIn: 850,
      tokensOut: 390,
      tokensTotal: 1240,
      latency: 245,
      toolCalls: 0,
      moderationDecision: "allow",
      status: "success",
    },
    {
      id: "tr-20260214-002",
      timestamp: "14/02/2026 14:28:12",
      employee: "Ana Silva",
      team: "Frontend",
      feature: "Content Moderation",
      model: "GPT-4",
      tokensIn: 620,
      tokensOut: 125,
      tokensTotal: 745,
      latency: 189,
      toolCalls: 2,
      moderationDecision: "flag",
      status: "success",
    },
    {
      id: "tr-20260214-003",
      timestamp: "14/02/2026 13:15:44",
      employee: "Carlos Santos",
      team: "Data",
      feature: "Documentos",
      model: "Claude 3",
      tokensIn: 1420,
      tokensOut: 680,
      tokensTotal: 2100,
      latency: 512,
      toolCalls: 1,
      moderationDecision: "allow",
      status: "success",
    },
    {
      id: "tr-20260214-004",
      timestamp: "14/02/2026 11:50:22",
      employee: "Mariana Costa",
      team: "Backend",
      feature: "Chat",
      model: "Gemini Lite 2.5",
      tokensIn: 340,
      tokensOut: 0,
      tokensTotal: 340,
      latency: 98,
      toolCalls: 0,
      moderationDecision: "block",
      status: "error",
    },
  ];

  return (
    <div className="space-y-6 pb-8">
      <Card>
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-gray-900">Traces ({traces.length})</h3>
            <div className="flex items-center gap-3">
              <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showOnlyFlagged}
                  onChange={(e) => setShowOnlyFlagged(e.target.checked)}
                  className="rounded border-gray-300 text-teal-500 focus:ring-teal-500"
                />
                Only flagged/blocked
              </label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar por Trace ID..."
                  className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 w-64"
                />
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Timestamp</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Trace ID</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Funcionário</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Equipe</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Funcionalidade</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Modelo</th>
                  <th className="px-4 py-3 text-right text-xs font-semibold text-gray-600 uppercase">Tokens</th>
                  <th className="px-4 py-3 text-right text-xs font-semibold text-gray-600 uppercase">Latência</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase">Tools</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Moderação</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {traces.map((trace) => (
                  <tr key={trace.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3 text-xs text-gray-500">{trace.timestamp}</td>
                    <td className="px-4 py-3">
                      <code className="text-xs font-mono text-teal-600">{trace.id}</code>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-900">{trace.employee}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{trace.team}</td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs font-medium rounded">
                        {trace.feature}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-0.5 bg-purple-100 text-purple-700 text-xs font-medium rounded">
                        {trace.model}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-900 text-right font-mono">
                      {trace.tokensTotal.toLocaleString()}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600 text-right">{trace.latency}ms</td>
                    <td className="px-4 py-3 text-sm text-gray-600 text-center">{trace.toolCalls}</td>
                    <td className="px-4 py-3">
                      <ModerationBadge status={trace.moderationDecision} />
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={trace.status} />
                    </td>
                    <td className="px-4 py-3">
                      <button
                        onClick={() => setSelectedTrace(trace.id)}
                        className="text-teal-600 hover:text-teal-700 text-xs font-medium"
                      >
                        Ver detalhes
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-200">
            <div className="text-sm text-gray-500">Mostrando 1-{traces.length} de {traces.length}</div>
            <div className="flex gap-2">
              <button className="px-3 py-1 border border-gray-200 rounded text-sm text-gray-600 hover:bg-gray-50">
                Anterior
              </button>
              <button className="px-3 py-1 border border-gray-200 rounded text-sm text-gray-600 hover:bg-gray-50">
                Próximo
              </button>
            </div>
          </div>
        </div>
      </Card>

      {/* Trace Detail Drawer */}
      {selectedTrace && (
        <Card>
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-gray-900">Detalhes do Trace</h3>
              <button
                onClick={() => setSelectedTrace(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <TraceDetailContent traceId={selectedTrace} />
          </div>
        </Card>
      )}
    </div>
  );
}

function TraceDetailContent({ traceId }: { traceId: string }) {
  const [activeTab, setActiveTab] = useState<"io" | "steps" | "moderation" | "metadata">("io");

  return (
    <>
      {/* Summary cards */}
      <div className="grid grid-cols-5 gap-3 mb-6">
        <Card>
          <div className="p-3">
            <p className="text-xs text-gray-600 mb-1">Tokens</p>
            <p className="text-lg font-semibold text-gray-900">1,240</p>
          </div>
        </Card>
        <Card>
          <div className="p-3">
            <p className="text-xs text-gray-600 mb-1">Custo</p>
            <p className="text-lg font-semibold text-gray-900">R$ 0.28</p>
          </div>
        </Card>
        <Card>
          <div className="p-3">
            <p className="text-xs text-gray-600 mb-1">Latência</p>
            <p className="text-lg font-semibold text-gray-900">245ms</p>
          </div>
        </Card>
        <Card>
          <div className="p-3">
            <p className="text-xs text-gray-600 mb-1">Modelo</p>
            <p className="text-sm font-semibold text-gray-900">Gemini</p>
          </div>
        </Card>
        <Card>
          <div className="p-3">
            <p className="text-xs text-gray-600 mb-1">Status</p>
            <StatusBadge status="success" />
          </div>
        </Card>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 border-b border-gray-200 mb-4">
        {[
          { value: "io", label: "Input/Output" },
          { value: "steps", label: "Steps/Spans" },
          { value: "moderation", label: "Moderation" },
          { value: "metadata", label: "Metadata" },
        ].map((tab) => (
          <button
            key={tab.value}
            onClick={() => setActiveTab(tab.value as any)}
            className={`pb-2 text-xs font-medium transition-colors ${
              activeTab === tab.value
                ? "border-b-2 border-teal-500 text-teal-600"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="max-h-96 overflow-y-auto">
        {activeTab === "io" && (
          <div className="space-y-4">
            <div>
              <h4 className="text-xs font-semibold text-gray-700 mb-2">Input (Prompt)</h4>
              <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg">
                <code className="text-xs text-gray-900">
                  Como posso otimizar queries SQL para melhorar performance do banco de dados?
                </code>
              </div>
            </div>
            <div>
              <h4 className="text-xs font-semibold text-gray-700 mb-2">Output (Resposta)</h4>
              <div className="p-3 bg-teal-50 border border-teal-200 rounded-lg">
                <code className="text-xs text-gray-900">
                  Aqui estão algumas estratégias para otimizar queries SQL: 1) Use índices apropriados...
                </code>
              </div>
            </div>
          </div>
        )}

        {activeTab === "steps" && (
          <div className="space-y-2">
            {[
              { step: "Input validation", duration: "12ms", status: "success" },
              { step: "Content moderation", duration: "45ms", status: "success" },
              { step: "LLM inference", duration: "178ms", status: "success" },
              { step: "Output validation", duration: "10ms", status: "success" },
            ].map((step, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span className="text-sm text-gray-900">{step.step}</span>
                </div>
                <span className="text-xs text-gray-500">{step.duration}</span>
              </div>
            ))}
          </div>
        )}

        {activeTab === "moderation" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-green-50 border border-green-200 rounded-lg">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="text-sm font-semibold text-green-900">Allowed</span>
                </div>
                <p className="text-xs text-green-700">Nenhuma violação detectada</p>
              </div>
              <span className="text-xs text-green-600 font-mono">Confidence: 98%</span>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-gray-700 mb-2">Categorias verificadas</h4>
              <div className="grid grid-cols-2 gap-2">
                {["PII", "Jailbreak", "Harassment", "Toxic Language"].map((cat) => (
                  <div key={cat} className="p-2 bg-gray-50 border border-gray-200 rounded text-xs text-gray-700">
                    {cat}: ✓ Pass
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "metadata" && (
          <div className="space-y-3">
            {[
              { key: "Workspace", value: "Production" },
              { key: "Environment", value: "prod-us-east-1" },
              { key: "User Agent", value: "Chrome/121.0.0.0" },
              { key: "IP Address", value: "192.168.1.100 (masked)" },
              { key: "Request ID", value: "req-20260214-abc123" },
              { key: "Session ID", value: "sess-xyz789" },
            ].map((item) => (
              <div key={item.key} className="flex items-center justify-between text-sm">
                <span className="text-gray-600">{item.key}</span>
                <code className="text-gray-900 text-xs font-mono">{item.value}</code>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Action buttons */}
      <div className="flex gap-2 mt-6 pt-4 border-t border-gray-200">
        <button className="flex-1 px-3 py-2 bg-teal-500 text-white rounded-lg text-xs font-medium hover:bg-teal-600 transition-colors flex items-center justify-center gap-2">
          <ExternalLink className="w-3 h-3" />
          Open in OpenLayer
        </button>
        <button className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs font-medium text-gray-700 hover:bg-gray-50 transition-colors">
          Create dataset example
        </button>
      </div>
    </>
  );
}

// Alerts Tab (Placeholder)
function AlertsTab() {
  return (
    <div className="flex items-center justify-center h-96">
      <div className="text-center">
        <Bell className="w-12 h-12 text-gray-300 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Alertas em desenvolvimento</h3>
        <p className="text-sm text-gray-500">
          Esta funcionalidade estará disponível em breve.
        </p>
      </div>
    </div>
  );
}

// Helper Components
function ModerationBadge({ status }: { status: "allow" | "flag" | "block" | "redact" }) {
  const config = {
    allow: { color: "bg-green-100 text-green-700", icon: CheckCircle, label: "Allow" },
    flag: { color: "bg-amber-100 text-amber-700", icon: AlertTriangle, label: "Flag" },
    block: { color: "bg-red-100 text-red-700", icon: XCircle, label: "Block" },
    redact: { color: "bg-purple-100 text-purple-700", icon: Eye, label: "Redact" },
  };

  const { color, icon: Icon, label } = config[status];

  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 ${color} text-xs font-medium rounded`}>
      <Icon className="w-3 h-3" />
      {label}
    </span>
  );
}

function StatusBadge({ status }: { status: "success" | "error" }) {
  return status === "success" ? (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-green-100 text-green-700 text-xs font-medium rounded">
      <CheckCircle className="w-3 h-3" />
      Success
    </span>
  ) : (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-red-100 text-red-700 text-xs font-medium rounded">
      <XCircle className="w-3 h-3" />
      Error
    </span>
  );
}

function PromptQualityBadge({ quality }: { quality: number }) {
  const getConfig = () => {
    if (quality >= 80) {
      return { color: "bg-green-100 text-green-700", label: "Qualidade Alta" };
    } else if (quality >= 60) {
      return { color: "bg-amber-100 text-amber-700", label: "Qualidade Média" };
    } else {
      return { color: "bg-red-100 text-red-700", label: "Qualidade Baixa" };
    }
  };

  const { color, label } = getConfig();

  return (
    <span 
      className={`inline-flex items-center gap-1 px-2 py-0.5 ${color} text-xs font-medium rounded`}
      title={`Qualidade do prompt: ${quality}%`}
    >
      {quality}%
    </span>
  );
}