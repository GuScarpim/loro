import { useState } from "react";
import { PageLayout, PageHeader, Card } from "../components/khon/PageLayout";
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Coins,
  Calendar,
  Download,
  Filter,
  Search,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

type TabType = "my-usage" | "team";
type PeriodType = "7d" | "30d" | "90d";
type TeamPeriodType = "7d" | "30d" | "custom";
type ViewType = "total" | "by-llm" | "by-feature";

export function TokenUsagePage() {
  const [activeTab, setActiveTab] = useState<TabType>("my-usage");
  const [period, setPeriod] = useState<PeriodType>("30d");
  const [teamPeriod, setTeamPeriod] = useState<TeamPeriodType>("30d");
  const [teamView, setTeamView] = useState<ViewType>("total");
  const [showFilters, setShowFilters] = useState(false);

  // Filters state
  const [filters, setFilters] = useState({
    llm: "Todos",
    user: "Todos",
    area: "Todos",
    feature: "Todos",
    workspace: "Todos",
  });

  const hasActiveFilters = Object.values(filters).some((v) => v !== "Todos");

  const clearFilters = () => {
    setFilters({
      llm: "Todos",
      user: "Todos",
      area: "Todos",
      feature: "Todos",
      workspace: "Todos",
    });
  };

  return (
    <div className="flex flex-col h-full">
      <PageHeader
        title="Token Usage"
        subtitle="Acompanhe consumo e padrões de uso de LLMs."
      />

      {/* Tabs */}
      <div className="border-b border-gray-200 mb-6">
        <div className="flex gap-6">
          <button
            onClick={() => setActiveTab("my-usage")}
            className={`pb-3 px-1 border-b-2 font-medium text-sm transition-colors ${
              activeTab === "my-usage"
                ? "border-teal-500 text-teal-600"
                : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
          >
            Meu consumo
          </button>
          <button
            onClick={() => setActiveTab("team")}
            className={`pb-3 px-1 border-b-2 font-medium text-sm transition-colors ${
              activeTab === "team"
                ? "border-teal-500 text-teal-600"
                : "border-transparent text-gray-500 hover:text-gray-700"
            }`}
          >
            Equipe
          </button>
        </div>
      </div>

      {/* Tab Content */}
      <div className="flex-1 overflow-y-auto">
        {activeTab === "my-usage" ? (
          <MyUsageTab period={period} setPeriod={setPeriod} />
        ) : (
          <TeamTab
            period={teamPeriod}
            setPeriod={setTeamPeriod}
            view={teamView}
            setView={setTeamView}
            filters={filters}
            setFilters={setFilters}
            showFilters={showFilters}
            setShowFilters={setShowFilters}
            hasActiveFilters={hasActiveFilters}
            clearFilters={clearFilters}
          />
        )}
      </div>
    </div>
  );
}

// My Usage Tab Component
function MyUsageTab({
  period,
  setPeriod,
}: {
  period: PeriodType;
  setPeriod: (p: PeriodType) => void;
}) {
  return (
    <div className="space-y-6 pb-8">
      {/* KPI Cards */}
      <div className="grid grid-cols-3 gap-6">
        <Card>
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm font-medium text-gray-600">Uso no período</p>
              <TrendingUp className="w-4 h-4 text-teal-500" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-semibold text-gray-900">Médio</span>
            </div>
            {/* Mini sparkline */}
            <div className="mt-4 h-8 flex items-end gap-1">
              {[40, 65, 45, 80, 60, 75, 70].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 bg-teal-100 rounded-t"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>
        </Card>

        <Card>
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm font-medium text-gray-600">Interações</p>
              <TrendingUp className="w-4 h-4 text-blue-500" />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-semibold text-gray-900">1,247</span>
              <span className="text-xs text-green-600 font-medium">+12%</span>
            </div>
            <p className="text-xs text-gray-500 mt-1">vs período anterior</p>
          </div>
        </Card>

        <Card>
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm font-medium text-gray-600">Modelo mais usado</p>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-semibold text-gray-900">Gemini</span>
            </div>
            <p className="text-xs text-gray-500 mt-1">67% do uso total</p>
          </div>
        </Card>
      </div>

      {/* Tokens over time */}
      <Card>
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-sm font-semibold text-gray-900">
              Tokens ao longo do tempo
            </h3>
            <div className="flex gap-2">
              {(["7d", "30d", "90d"] as PeriodType[]).map((p) => (
                <button
                  key={p}
                  onClick={() => setPeriod(p)}
                  className={`px-3 py-1 rounded text-xs font-medium transition-colors ${
                    period === p
                      ? "bg-teal-100 text-teal-700"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          {/* Simple line chart placeholder */}
          <div className="h-64 flex items-end gap-2">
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

          <div className="flex items-center gap-6 mt-4 text-xs">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-teal-500" />
              <span className="text-gray-600">Input</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-blue-500" />
              <span className="text-gray-600">Output</span>
            </div>
          </div>
        </div>
      </Card>

      {/* Distribution by LLM */}
      <Card>
        <div className="p-6">
          <h3 className="text-sm font-semibold text-gray-900 mb-6">
            Distribuição por LLM
          </h3>
          <div className="grid grid-cols-2 gap-8">
            {/* Donut chart placeholder */}
            <div className="flex items-center justify-center">
              <div className="relative w-48 h-48">
                <svg viewBox="0 0 100 100" className="transform -rotate-90">
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="20"
                    strokeDasharray="167.55 251.33"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="#3b82f6"
                    strokeWidth="20"
                    strokeDasharray="83.77 335.10"
                    strokeDashoffset="-167.55"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth="20"
                    strokeDasharray="50.26 368.61"
                    strokeDashoffset="-251.33"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-2xl font-semibold text-gray-900">
                      100%
                    </div>
                    <div className="text-xs text-gray-500">Total</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Legend */}
            <div className="flex flex-col justify-center gap-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-emerald-500" />
                  <span className="text-sm text-gray-700">Gemini Lite 2.5</span>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold text-gray-900">67%</div>
                  <div className="text-xs text-gray-500">168K tokens</div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-blue-500" />
                  <span className="text-sm text-gray-700">GPT-4</span>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold text-gray-900">23%</div>
                  <div className="text-xs text-gray-500">58K tokens</div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-amber-500" />
                  <span className="text-sm text-gray-700">Claude 3</span>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold text-gray-900">10%</div>
                  <div className="text-xs text-gray-500">25K tokens</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Top Sessions */}
      <Card>
        <div className="p-6">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">
            Top sessões
          </h3>
          <div className="overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                    Session / Chat
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                    Tokens
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                    Data
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {[
                  {
                    name: "Análise de dados Q4",
                    tokens: "12,450",
                    date: "14/02/2026",
                  },
                  {
                    name: "Criação de conteúdo blog",
                    tokens: "8,920",
                    date: "13/02/2026",
                  },
                  {
                    name: "Revisão de código Python",
                    tokens: "7,340",
                    date: "12/02/2026",
                  },
                  {
                    name: "Tradução documentação",
                    tokens: "6,180",
                    date: "11/02/2026",
                  },
                  {
                    name: "Brainstorming features",
                    tokens: "5,620",
                    date: "10/02/2026",
                  },
                ].map((session, i) => (
                  <tr key={i} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3 text-sm text-gray-900">
                      {session.name}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">
                      {session.tokens}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-500">
                      {session.date}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Card>
    </div>
  );
}

// Team Tab Component
function TeamTab({
  period,
  setPeriod,
  view,
  setView,
  filters,
  setFilters,
  showFilters,
  setShowFilters,
  hasActiveFilters,
  clearFilters,
}: {
  period: TeamPeriodType;
  setPeriod: (p: TeamPeriodType) => void;
  view: ViewType;
  setView: (v: ViewType) => void;
  filters: any;
  setFilters: (f: any) => void;
  showFilters: boolean;
  setShowFilters: (s: boolean) => void;
  hasActiveFilters: boolean;
  clearFilters: () => void;
}) {
  return (
    <div className="space-y-6 pb-8">
      {/* Filters Bar */}
      <Card>
        <div className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-gray-400" />
              <span className="text-sm font-medium text-gray-700">Filtros</span>
              {hasActiveFilters && (
                <span className="px-2 py-0.5 bg-teal-100 text-teal-700 text-xs font-medium rounded">
                  {Object.values(filters).filter((v) => v !== "Todos").length}{" "}
                  ativos
                </span>
              )}
            </div>
            <div className="flex items-center gap-2">
              {hasActiveFilters && (
                <button
                  onClick={clearFilters}
                  className="text-xs text-gray-600 hover:text-gray-900 font-medium"
                >
                  Limpar filtros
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
            <div className="grid grid-cols-5 gap-4 mt-4 pt-4 border-t border-gray-200">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-2">
                  Período
                </label>
                <select
                  value={period}
                  onChange={(e) => setPeriod(e.target.value as TeamPeriodType)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                >
                  <option value="7d">Últimos 7 dias</option>
                  <option value="30d">Últimos 30 dias</option>
                  <option value="custom">Personalizado</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-2">
                  LLM/Modelo
                </label>
                <select
                  value={filters.llm}
                  onChange={(e) =>
                    setFilters({ ...filters, llm: e.target.value })
                  }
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
                  Usuário
                </label>
                <select
                  value={filters.user}
                  onChange={(e) =>
                    setFilters({ ...filters, user: e.target.value })
                  }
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
                  Área
                </label>
                <select
                  value={filters.area}
                  onChange={(e) =>
                    setFilters({ ...filters, area: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                >
                  <option>Todos</option>
                  <option>Engenharia</option>
                  <option>Produto</option>
                  <option>Marketing</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-2">
                  Funcionalidade
                </label>
                <select
                  value={filters.feature}
                  onChange={(e) =>
                    setFilters({ ...filters, feature: e.target.value })
                  }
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
            </div>
          )}
        </div>
      </Card>

      {/* KPI Cards */}
      <div className="grid grid-cols-6 gap-4">
        <Card>
          <div className="p-4">
            <p className="text-xs font-medium text-gray-600 mb-2">
              Custo total
            </p>
            <p className="text-xl font-semibold text-gray-900">R$ 4.280</p>
            <p className="text-xs text-green-600 font-medium mt-1">+8.2%</p>
          </div>
        </Card>
        <Card>
          <div className="p-4">
            <p className="text-xs font-medium text-gray-600 mb-2">
              Tokens totais
            </p>
            <p className="text-xl font-semibold text-gray-900">2.4M</p>
            <p className="text-xs text-green-600 font-medium mt-1">+12.5%</p>
          </div>
        </Card>
        <Card>
          <div className="p-4">
            <p className="text-xs font-medium text-gray-600 mb-2">
              Requests totais
            </p>
            <p className="text-xl font-semibold text-gray-900">18.4K</p>
            <p className="text-xs text-blue-600 font-medium mt-1">+5.3%</p>
          </div>
        </Card>
        <Card>
          <div className="p-4">
            <p className="text-xs font-medium text-gray-600 mb-2">
              Custo/request
            </p>
            <p className="text-xl font-semibold text-gray-900">R$ 0.23</p>
            <p className="text-xs text-red-600 font-medium mt-1">-2.1%</p>
          </div>
        </Card>
        <Card>
          <div className="p-4">
            <p className="text-xs font-medium text-gray-600 mb-2">Top LLM</p>
            <p className="text-xl font-semibold text-gray-900">Gemini</p>
            <p className="text-xs text-gray-500 mt-1">58% do custo</p>
          </div>
        </Card>
        <Card>
          <div className="p-4">
            <p className="text-xs font-medium text-gray-600 mb-2">Burn rate</p>
            <p className="text-xl font-semibold text-gray-900">R$ 6.1K</p>
            <p className="text-xs text-gray-500 mt-1">projeção mês</p>
          </div>
        </Card>
      </div>

      {/* Cost over time */}
      <Card>
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-sm font-semibold text-gray-900">
              Custo ao longo do tempo
            </h3>
            <div className="flex gap-2">
              {(
                [
                  { value: "total", label: "Total" },
                  { value: "by-llm", label: "Por LLM" },
                  { value: "by-feature", label: "Por funcionalidade" },
                ] as const
              ).map((v) => (
                <button
                  key={v.value}
                  onClick={() => setView(v.value)}
                  className={`px-3 py-1 rounded text-xs font-medium transition-colors ${
                    view === v.value
                      ? "bg-teal-100 text-teal-700"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {v.label}
                </button>
              ))}
            </div>
          </div>

          {/* Area Chart with Recharts */}
          <ResponsiveContainer width="100%" height={256}>
            <AreaChart
              data={generateChartData()}
              margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
            >
              <defs>
                <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#14b8a6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorGemini" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorGPT" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorClaude" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorChat" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorModeration" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ec4899" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#ec4899" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorDocs" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis
                dataKey="day"
                tick={{ fontSize: 12, fill: "#6b7280" }}
                tickLine={false}
                axisLine={{ stroke: "#e5e7eb" }}
              />
              <YAxis
                tick={{ fontSize: 12, fill: "#6b7280" }}
                tickLine={false}
                axisLine={{ stroke: "#e5e7eb" }}
                tickFormatter={(value) => `R$ ${value}`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#fff",
                  border: "1px solid #e5e7eb",
                  borderRadius: "8px",
                  padding: "12px",
                  fontSize: "12px",
                }}
                formatter={(value: any) => [`R$ ${value}`, ""]}
              />
              <Legend
                wrapperStyle={{ fontSize: "12px", paddingTop: "16px" }}
                iconType="circle"
              />
              
              {view === "total" && (
                <Area
                  type="monotone"
                  dataKey="total"
                  stroke="#14b8a6"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorTotal)"
                  name="Custo Total"
                />
              )}
              
              {view === "by-llm" && (
                <>
                  <Area
                    type="monotone"
                    dataKey="gemini"
                    stroke="#10b981"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorGemini)"
                    name="Gemini"
                    stackId="1"
                  />
                  <Area
                    type="monotone"
                    dataKey="gpt4"
                    stroke="#3b82f6"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorGPT)"
                    name="GPT-4"
                    stackId="1"
                  />
                  <Area
                    type="monotone"
                    dataKey="claude"
                    stroke="#f59e0b"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorClaude)"
                    name="Claude 3"
                    stackId="1"
                  />
                </>
              )}
              
              {view === "by-feature" && (
                <>
                  <Area
                    type="monotone"
                    dataKey="chat"
                    stroke="#8b5cf6"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorChat)"
                    name="Chat"
                    stackId="1"
                  />
                  <Area
                    type="monotone"
                    dataKey="moderation"
                    stroke="#ec4899"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorModeration)"
                    name="Moderação"
                    stackId="1"
                  />
                  <Area
                    type="monotone"
                    dataKey="docs"
                    stroke="#06b6d4"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorDocs)"
                    name="Documentos"
                    stackId="1"
                  />
                </>
              )}
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* LLM Usage */}
      <Card>
        <div className="p-6">
          <h3 className="text-sm font-semibold text-gray-900 mb-6">
            Quais LLMs a equipe usa?
          </h3>
          <div className="grid grid-cols-2 gap-8">
            {/* Bar chart */}
            <div className="space-y-4">
              {[
                { name: "Gemini Lite 2.5", value: 58, color: "bg-emerald-500" },
                { name: "GPT-4", value: 28, color: "bg-blue-500" },
                { name: "Claude 3", value: 14, color: "bg-amber-500" },
              ].map((llm) => (
                <div key={llm.name}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-700">{llm.name}</span>
                    <span className="text-sm font-semibold text-gray-900">
                      {llm.value}%
                    </span>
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

            {/* Table */}
            <div className="overflow-hidden border border-gray-200 rounded-lg">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-3 py-2 text-left text-xs font-semibold text-gray-600">
                      LLM
                    </th>
                    <th className="px-3 py-2 text-right text-xs font-semibold text-gray-600">
                      Custo
                    </th>
                    <th className="px-3 py-2 text-right text-xs font-semibold text-gray-600">
                      %
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {[
                    { name: "Gemini Lite 2.5", cost: "R$ 2.482", pct: "58%" },
                    { name: "GPT-4", cost: "R$ 1.198", pct: "28%" },
                    { name: "Claude 3", cost: "R$ 599", pct: "14%" },
                  ].map((row, i) => (
                    <tr key={i} className="hover:bg-gray-50">
                      <td className="px-3 py-2 text-gray-900">{row.name}</td>
                      <td className="px-3 py-2 text-right text-gray-600">
                        {row.cost}
                      </td>
                      <td className="px-3 py-2 text-right font-medium text-gray-900">
                        {row.pct}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </Card>

      {/* Cost by Feature */}
      <Card>
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-sm font-semibold text-gray-900">
                Custo por funcionalidade
              </h3>
              <p className="text-xs text-gray-500 mt-1">
                Funcionalidade representa o módulo acionado (Chat, Moderação,
                Varinha, Docs, Imagens).
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {[
              { name: "Chat", value: 45, cost: "R$ 1.926" },
              { name: "Content Moderation", value: 25, cost: "R$ 1.070" },
              { name: "Varinha Mágica", value: 15, cost: "R$ 642" },
              { name: "Documentos", value: 10, cost: "R$ 428" },
              { name: "Imagens", value: 5, cost: "R$ 214" },
            ].map((feature) => (
              <div key={feature.name}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-700">{feature.name}</span>
                  <div className="flex items-center gap-4">
                    <span className="text-sm text-gray-600">{feature.cost}</span>
                    <span className="text-sm font-semibold text-gray-900 w-12 text-right">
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

      {/* Heatmap */}
      <Card>
        <div className="p-6">
          <h3 className="text-sm font-semibold text-gray-900 mb-6">
            Matriz: LLM × Funcionalidade
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  <th className="border border-gray-200 bg-gray-50 px-4 py-2 text-xs font-semibold text-gray-600 text-left">
                    Funcionalidade
                  </th>
                  <th className="border border-gray-200 bg-gray-50 px-4 py-2 text-xs font-semibold text-gray-600">
                    Gemini
                  </th>
                  <th className="border border-gray-200 bg-gray-50 px-4 py-2 text-xs font-semibold text-gray-600">
                    GPT-4
                  </th>
                  <th className="border border-gray-200 bg-gray-50 px-4 py-2 text-xs font-semibold text-gray-600">
                    Claude 3
                  </th>
                </tr>
              </thead>
              <tbody>
                {[
                  { name: "Chat", values: [850, 420, 180] },
                  { name: "Content Moderation", values: [620, 280, 95] },
                  { name: "Varinha Mágica", values: [380, 190, 72] },
                  { name: "Documentos", values: [290, 105, 58] },
                  { name: "Imagens", values: [145, 68, 42] },
                ].map((row) => (
                  <tr key={row.name}>
                    <td className="border border-gray-200 px-4 py-3 text-sm text-gray-700 font-medium">
                      {row.name}
                    </td>
                    {row.values.map((val, i) => {
                      const intensity = Math.min(100, (val / 1000) * 100);
                      return (
                        <td
                          key={i}
                          className="border border-gray-200 px-4 py-3 text-center text-sm font-semibold cursor-pointer hover:ring-2 hover:ring-teal-500 transition-all"
                          style={{
                            backgroundColor: `rgba(20, 184, 166, ${
                              intensity / 100
                            })`,
                            color: intensity > 50 ? "#fff" : "#374151",
                          }}
                        >
                          R$ {val}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mt-4">
            💡 Clique em uma célula para drill-down detalhado
          </p>
        </div>
      </Card>

      {/* User consumption table */}
      <Card>
        <div className="p-6">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">
            Consumo por usuário
          </h3>
          <div className="overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                    Usuário
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                    Área
                  </th>
                  <th className="px-4 py-3 text-right text-xs font-semibold text-gray-600 uppercase">
                    Tokens
                  </th>
                  <th className="px-4 py-3 text-right text-xs font-semibold text-gray-600 uppercase">
                    Requests
                  </th>
                  <th className="px-4 py-3 text-right text-xs font-semibold text-gray-600 uppercase">
                    Custo
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                    LLM principal
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                    Funcionalidade
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {[
                  {
                    user: "Paulo Egidio",
                    area: "Engenharia",
                    tokens: "420K",
                    requests: "3.2K",
                    cost: "R$ 982",
                    llm: "Gemini",
                    feature: "Chat",
                  },
                  {
                    user: "Ana Silva",
                    area: "Produto",
                    tokens: "380K",
                    requests: "2.8K",
                    cost: "R$ 845",
                    llm: "GPT-4",
                    feature: "Documentos",
                  },
                  {
                    user: "Carlos Santos",
                    area: "Marketing",
                    tokens: "310K",
                    requests: "2.4K",
                    cost: "R$ 720",
                    llm: "Claude 3",
                    feature: "Content Moderation",
                  },
                  {
                    user: "Mariana Costa",
                    area: "Vendas",
                    tokens: "280K",
                    requests: "2.1K",
                    cost: "R$ 654",
                    llm: "Gemini",
                    feature: "Chat",
                  },
                  {
                    user: "Roberto Lima",
                    area: "Suporte",
                    tokens: "245K",
                    requests: "1.9K",
                    cost: "R$ 572",
                    llm: "GPT-4",
                    feature: "Varinha Mágica",
                  },
                ].map((row, i) => (
                  <tr key={i} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3 text-sm font-medium text-gray-900">
                      {row.user}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">
                      {row.area}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-900 text-right">
                      {row.tokens}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600 text-right">
                      {row.requests}
                    </td>
                    <td className="px-4 py-3 text-sm font-semibold text-gray-900 text-right">
                      {row.cost}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">
                      {row.llm}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">
                      {row.feature}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mt-4">
            ℹ️ Visível apenas para perfis com permissão de gestão.
          </p>
        </div>
      </Card>

      {/* Areas */}
      <Card>
        <div className="p-6">
          <h3 className="text-sm font-semibold text-gray-900 mb-6">
            Custo por Área
          </h3>
          <div className="h-64 flex items-end gap-4">
            {[
              { name: "Engenharia", value: 35, color: "bg-blue-500" },
              { name: "Produto", value: 28, color: "bg-teal-500" },
              { name: "Marketing", value: 18, color: "bg-purple-500" },
              { name: "Vendas", value: 12, color: "bg-amber-500" },
              { name: "Suporte", value: 7, color: "bg-rose-500" },
            ].map((area) => (
              <div key={area.name} className="flex-1 flex flex-col items-center">
                <div className="w-full flex flex-col justify-end h-56">
                  <div
                    className={`w-full ${area.color} rounded-t transition-all hover:opacity-80 cursor-pointer`}
                    style={{ height: `${(area.value / 35) * 100}%` }}
                  />
                </div>
                <div className="text-center mt-3">
                  <div className="text-xs font-medium text-gray-900">
                    {area.value}%
                  </div>
                  <div className="text-xs text-gray-500 mt-1">{area.name}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}

// Helper function to generate chart data
function generateChartData() {
  const days = 30;
  const data = [];
  let total = 0;
  let gemini = 0;
  let gpt4 = 0;
  let claude = 0;
  let chat = 0;
  let moderation = 0;
  let docs = 0;

  for (let i = 0; i < days; i++) {
    total += Math.floor(Math.random() * 100) + 50;
    gemini += Math.floor(Math.random() * 50) + 20;
    gpt4 += Math.floor(Math.random() * 30) + 10;
    claude += Math.floor(Math.random() * 20) + 5;
    chat += Math.floor(Math.random() * 40) + 20;
    moderation += Math.floor(Math.random() * 20) + 10;
    docs += Math.floor(Math.random() * 10) + 5;

    data.push({
      day: `D${i + 1}`,
      total,
      gemini,
      gpt4,
      claude,
      chat,
      moderation,
      docs,
    });
  }

  return data;
}