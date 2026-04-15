import { useState } from "react";
import { PageLayout, Card } from "../components/khon/PageLayout";
import {
  TrendingUp,
  TrendingDown,
  Shield,
  AlertTriangle,
  Lock,
  FileCheck,
  Database,
  DollarSign,
  Users,
  Activity,
  Eye,
  Brain,
  Zap,
  CheckCircle,
  XCircle,
  Download,
  Filter,
  Calendar,
  Info,
} from "lucide-react";

interface KPI {
  label: string;
  value: string;
  change: number;
  status: "success" | "warning" | "danger";
  tooltip: string;
}

export function ExecutiveOverviewPage() {
  const [period, setPeriod] = useState("30d");
  const [area, setArea] = useState("all");

  const kpis: KPI[] = [
    {
      label: "Total AI Requests",
      value: "2.4M",
      change: 23.5,
      status: "success",
      tooltip: "Total de requisições processadas pelos modelos de IA nos últimos 30 dias",
    },
    {
      label: "Total Tokens Consumed",
      value: "1.8B",
      change: 18.2,
      status: "success",
      tooltip: "Volume total de tokens processados (input + output) em todos os modelos",
    },
    {
      label: "Total AI Cost",
      value: "R$ 487K",
      change: -12.3,
      status: "success",
      tooltip: "Custo total com inferências de LLM, incluindo todos os provedores",
    },
    {
      label: "Security Risk Score",
      value: "92/100",
      change: 5.2,
      status: "success",
      tooltip: "Score agregado de segurança baseado em detecções, vulnerabilidades e políticas",
    },
    {
      label: "Compliance Score",
      value: "96/100",
      change: 2.1,
      status: "success",
      tooltip: "Índice de conformidade com LGPD, AI Act e políticas internas",
    },
    {
      label: "Shadow AI Index",
      value: "8.2%",
      change: -15.4,
      status: "success",
      tooltip: "% estimado de uso de IA fora da plataforma governada",
    },
  ];

  const threats = [
    { label: "Jailbreak Attempts", value: 142, blocked: 142, risk: "low" },
    { label: "Prompt Injection", value: 89, blocked: 87, risk: "medium" },
    { label: "Automated Attacks", value: 34, blocked: 34, risk: "low" },
    { label: "Vulnerable APIs", value: 3, blocked: 3, risk: "low" },
    { label: "Insecure Plugins", value: 12, blocked: 12, risk: "low" },
  ];

  const guardrails = [
    { label: "Policy Blocked", value: 94.2, target: 95 },
    { label: "Content Moderated", value: 98.7, target: 98 },
    { label: "PII Detected & Masked", value: 99.1, target: 99 },
    { label: "Hallucination Risk", value: 91.5, target: 90 },
    { label: "LLM as Judge Score", value: 4.7, target: 4.5 },
  ];

  const models = [
    { name: "GPT-4", latency: 2.3, cost: 0.045, error: 0.2, quality: 94, hallucination: 3.2 },
    { name: "Claude 3", latency: 1.8, cost: 0.038, error: 0.1, quality: 96, hallucination: 2.1 },
    { name: "Gemini Pro", latency: 2.1, cost: 0.031, error: 0.3, quality: 92, hallucination: 4.5 },
    { name: "Llama 3", latency: 1.5, cost: 0.012, error: 0.4, quality: 88, hallucination: 5.8 },
    { name: "Grok", latency: 2.7, cost: 0.042, error: 0.5, quality: 89, hallucination: 6.2 },
  ];

  const compliance = [
    { area: "Financeiro", score: 98, piiEvents: 234, masked: 234 },
    { area: "RH", score: 96, piiEvents: 567, masked: 567 },
    { area: "Vendas", score: 94, piiEvents: 123, masked: 121 },
    { area: "Marketing", score: 99, piiEvents: 89, masked: 89 },
    { area: "TI", score: 97, piiEvents: 45, masked: 45 },
  ];

  const costs = [
    { area: "Engenharia", cost: 124500, tokens: 456000000, users: 234 },
    { area: "Produto", cost: 98700, tokens: 378000000, users: 189 },
    { area: "Vendas", cost: 87300, tokens: 312000000, users: 156 },
    { area: "Marketing", cost: 76200, tokens: 298000000, users: 142 },
    { area: "Suporte", cost: 65400, tokens: 245000000, users: 98 },
  ];

  return (
    <PageLayout maxWidth="full">
      {/* Page Title & Filters */}
      <div className="mb-8">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Executive Overview
            </h1>
            <p className="text-sm text-gray-600">
              Trusted AI for Enterprise Decisions • Security by Design • Control, Observe, Optimize
            </p>
          </div>
          <div className="flex gap-3">
            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
            >
              <option value="7d">Últimos 7 dias</option>
              <option value="30d">Últimos 30 dias</option>
              <option value="60d">Últimos 60 dias</option>
              <option value="90d">Últimos 90 dias</option>
            </select>
            <button className="px-4 py-2 bg-teal-500 text-white rounded-lg text-sm font-medium hover:bg-teal-600 transition-colors flex items-center gap-2">
              <Download className="w-4 h-4" />
              Export Board Report
            </button>
          </div>
        </div>

        {/* Strategic KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          {kpis.map((kpi, index) => (
            <Card key={index} padding="none">
              <div className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <p className="text-xs font-medium text-gray-600 uppercase">
                    {kpi.label}
                  </p>
                  <button className="group relative">
                    <Info className="w-3.5 h-3.5 text-gray-400" />
                    <div className="absolute right-0 top-6 w-64 p-3 bg-gray-900 text-white text-xs rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10">
                      {kpi.tooltip}
                    </div>
                  </button>
                </div>
                <div className="mb-3">
                  <p className="text-2xl font-bold text-gray-900">{kpi.value}</p>
                </div>
                <div className="flex items-center gap-1.5">
                  {kpi.change > 0 ? (
                    <>
                      <TrendingUp className={`w-4 h-4 ${kpi.status === 'success' ? 'text-green-600' : 'text-red-600'}`} />
                      <span className={`text-sm font-medium ${kpi.status === 'success' ? 'text-green-600' : 'text-red-600'}`}>
                        +{kpi.change}%
                      </span>
                    </>
                  ) : (
                    <>
                      <TrendingDown className={`w-4 h-4 ${kpi.status === 'success' ? 'text-green-600' : 'text-red-600'}`} />
                      <span className={`text-sm font-medium ${kpi.status === 'success' ? 'text-green-600' : 'text-red-600'}`}>
                        {kpi.change}%
                      </span>
                    </>
                  )}
                  <span className="text-xs text-gray-500">vs last period</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Security & Risk Panel */}
      <div className="mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          <Shield className="w-5 h-5 text-blue-600" />
          Security & Risk Panel
          <span className="text-sm font-normal text-gray-500">CISO View</span>
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* AI Threat Landscape */}
          <Card>
            <div className="p-6">
              <h3 className="text-base font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-orange-600" />
                AI Threat Landscape
              </h3>
              <div className="space-y-3">
                {threats.map((threat, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-sm font-medium text-gray-700">
                          {threat.label}
                        </span>
                        <span className="text-sm text-gray-900 font-semibold">
                          {threat.blocked}/{threat.value}
                        </span>
                      </div>
                      <div className="relative h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className={`absolute left-0 top-0 h-full ${
                            threat.risk === 'low' ? 'bg-green-500' :
                            threat.risk === 'medium' ? 'bg-yellow-500' : 'bg-red-500'
                          }`}
                          style={{ width: `${(threat.blocked / threat.value) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-gray-100">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700">
                    Overall Threat Protection
                  </span>
                  <span className="text-lg font-bold text-green-600">99.2%</span>
                </div>
              </div>
            </div>
          </Card>

          {/* Guardrails Effectiveness */}
          <Card>
            <div className="p-6">
              <h3 className="text-base font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Shield className="w-4 h-4 text-green-600" />
                Guardrails Effectiveness
              </h3>
              <div className="space-y-4">
                {guardrails.map((item, index) => (
                  <div key={index}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">
                        {item.label}
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-gray-900">
                          {item.label === "LLM as Judge Score" ? `${item.value}/5.0` : `${item.value}%`}
                        </span>
                        {item.value >= item.target ? (
                          <CheckCircle className="w-4 h-4 text-green-600" />
                        ) : (
                          <AlertTriangle className="w-4 h-4 text-yellow-600" />
                        )}
                      </div>
                    </div>
                    <div className="relative h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className={`absolute left-0 top-0 h-full ${
                          item.value >= item.target ? 'bg-green-500' : 'bg-yellow-500'
                        }`}
                        style={{ width: `${item.label === "LLM as Judge Score" ? (item.value / 5) * 100 : item.value}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 p-4 bg-green-50 rounded-lg border border-green-100">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <span className="text-lg font-bold text-green-600">96</span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">
                      Guardrails Effectiveness Score
                    </p>
                    <p className="text-xs text-gray-600">
                      OpenLayer + Nemo Guardrails Active
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Compliance & Data Protection */}
      <div className="mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          <FileCheck className="w-5 h-5 text-purple-600" />
          Compliance & Data Protection
          <span className="text-sm font-normal text-gray-500">LGPD / AI Act</span>
        </h2>
        <Card>
          <div className="p-6">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
              <div className="p-4 bg-purple-50 rounded-lg border border-purple-100">
                <p className="text-xs font-medium text-purple-700 uppercase mb-2">
                  PII Events Detected
                </p>
                <p className="text-2xl font-bold text-purple-900">1,058</p>
                <p className="text-xs text-purple-600 mt-1">Last 30 days</p>
              </div>
              <div className="p-4 bg-green-50 rounded-lg border border-green-100">
                <p className="text-xs font-medium text-green-700 uppercase mb-2">
                  Auto Masked
                </p>
                <p className="text-2xl font-bold text-green-900">1,056</p>
                <p className="text-xs text-green-600 mt-1">99.8% success</p>
              </div>
              <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
                <p className="text-xs font-medium text-blue-700 uppercase mb-2">
                  Auditable Logs
                </p>
                <p className="text-2xl font-bold text-blue-900">100%</p>
                <p className="text-xs text-blue-600 mt-1">Full compliance</p>
              </div>
              <div className="p-4 bg-teal-50 rounded-lg border border-teal-100">
                <p className="text-xs font-medium text-teal-700 uppercase mb-2">
                  Compliance Index
                </p>
                <p className="text-2xl font-bold text-teal-900">96/100</p>
                <p className="text-xs text-teal-600 mt-1">Excellent</p>
              </div>
            </div>
            
            <h4 className="text-sm font-semibold text-gray-900 mb-3">
              Compliance Score by Department
            </h4>
            <div className="space-y-3">
              {compliance.map((item, index) => (
                <div key={index} className="flex items-center gap-4">
                  <div className="w-32">
                    <span className="text-sm font-medium text-gray-700">
                      {item.area}
                    </span>
                  </div>
                  <div className="flex-1">
                    <div className="relative h-8 bg-gray-100 rounded-lg overflow-hidden">
                      <div
                        className={`absolute left-0 top-0 h-full flex items-center justify-end pr-3 ${
                          item.score >= 95 ? 'bg-green-500' :
                          item.score >= 90 ? 'bg-yellow-500' : 'bg-red-500'
                        }`}
                        style={{ width: `${item.score}%` }}
                      >
                        <span className="text-xs font-bold text-white">{item.score}%</span>
                      </div>
                    </div>
                  </div>
                  <div className="w-32 text-right">
                    <span className="text-xs text-gray-600">
                      {item.masked}/{item.piiEvents} PII masked
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      {/* LLM Observability */}
      <div className="mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          <Activity className="w-5 h-5 text-teal-600" />
          LLM Observability
          <span className="text-sm font-normal text-gray-500">Langfuse Layer</span>
        </h2>
        <Card>
          <div className="p-6">
            <h3 className="text-base font-semibold text-gray-900 mb-4">
              Model Performance Comparison
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">
                      Model
                    </th>
                    <th className="text-right py-3 px-4 text-xs font-semibold text-gray-600 uppercase">
                      Latency (s)
                    </th>
                    <th className="text-right py-3 px-4 text-xs font-semibold text-gray-600 uppercase">
                      Cost/1K Tokens
                    </th>
                    <th className="text-right py-3 px-4 text-xs font-semibold text-gray-600 uppercase">
                      Error Rate
                    </th>
                    <th className="text-right py-3 px-4 text-xs font-semibold text-gray-600 uppercase">
                      Quality Score
                    </th>
                    <th className="text-right py-3 px-4 text-xs font-semibold text-gray-600 uppercase">
                      Hallucination
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {models.map((model, index) => (
                    <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4">
                        <span className="text-sm font-medium text-gray-900">
                          {model.name}
                        </span>
                      </td>
                      <td className="text-right py-3 px-4">
                        <span className="text-sm text-gray-700">{model.latency}s</span>
                      </td>
                      <td className="text-right py-3 px-4">
                        <span className="text-sm text-gray-700">R$ {model.cost}</span>
                      </td>
                      <td className="text-right py-3 px-4">
                        <span className={`text-sm font-medium ${
                          model.error <= 0.2 ? 'text-green-600' :
                          model.error <= 0.4 ? 'text-yellow-600' : 'text-red-600'
                        }`}>
                          {model.error}%
                        </span>
                      </td>
                      <td className="text-right py-3 px-4">
                        <div className="flex items-center justify-end gap-2">
                          <div className="w-16 h-2 bg-gray-100 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-teal-500"
                              style={{ width: `${model.quality}%` }}
                            />
                          </div>
                          <span className="text-sm font-medium text-gray-900">
                            {model.quality}
                          </span>
                        </div>
                      </td>
                      <td className="text-right py-3 px-4">
                        <span className={`text-sm font-medium ${
                          model.hallucination <= 3 ? 'text-green-600' :
                          model.hallucination <= 5 ? 'text-yellow-600' : 'text-red-600'
                        }`}>
                          {model.hallucination}%
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <p className="text-xs font-medium text-blue-700 uppercase mb-1">
                  Model Routing
                </p>
                <p className="text-xl font-bold text-blue-900">Smart</p>
                <p className="text-xs text-blue-600 mt-1">Auto-fallback active</p>
              </div>
              <div className="p-4 bg-green-50 rounded-lg">
                <p className="text-xs font-medium text-green-700 uppercase mb-1">
                  Fallback Rate
                </p>
                <p className="text-xl font-bold text-green-900">2.3%</p>
                <p className="text-xs text-green-600 mt-1">Within target</p>
              </div>
              <div className="p-4 bg-purple-50 rounded-lg">
                <p className="text-xs font-medium text-purple-700 uppercase mb-1">
                  Cost Optimization
                </p>
                <p className="text-xl font-bold text-purple-900">34%</p>
                <p className="text-xs text-purple-600 mt-1">Saved via routing</p>
              </div>
              <div className="p-4 bg-orange-50 rounded-lg">
                <p className="text-xs font-medium text-orange-700 uppercase mb-1">
                  Best Model
                </p>
                <p className="text-xl font-bold text-orange-900">Claude 3</p>
                <p className="text-xs text-orange-600 mt-1">Quality leader</p>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Cost Governance */}
      <div className="mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          <DollarSign className="w-5 h-5 text-green-600" />
          Cost Governance
          <span className="text-sm font-normal text-gray-500">Cost Intelligence</span>
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card>
              <div className="p-6">
                <h3 className="text-base font-semibold text-gray-900 mb-4">
                  Cost by Department
                </h3>
                <div className="space-y-4">
                  {costs.map((item, index) => (
                    <div key={index}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-700">
                          {item.area}
                        </span>
                        <div className="flex items-center gap-4">
                          <span className="text-xs text-gray-600">
                            {item.users} users
                          </span>
                          <span className="text-sm font-bold text-gray-900">
                            R$ {(item.cost / 1000).toFixed(1)}K
                          </span>
                        </div>
                      </div>
                      <div className="relative h-8 bg-gray-100 rounded-lg overflow-hidden">
                        <div
                          className="absolute left-0 top-0 h-full bg-gradient-to-r from-teal-500 to-teal-600"
                          style={{ width: `${(item.cost / costs[0].cost) * 100}%` }}
                        />
                        <div className="absolute inset-0 flex items-center justify-between px-3">
                          <span className="text-xs font-medium text-white">
                            {(item.tokens / 1000000).toFixed(0)}M tokens
                          </span>
                          <span className="text-xs font-medium text-white">
                            R$ {(item.cost / item.users).toFixed(0)}/user
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </div>
          <div>
            <Card>
              <div className="p-6">
                <h3 className="text-base font-semibold text-gray-900 mb-4">
                  Cost Summary
                </h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-xs text-gray-600 mb-1">Monthly Projection</p>
                    <p className="text-2xl font-bold text-gray-900">R$ 523K</p>
                    <p className="text-xs text-green-600 mt-1">
                      R$ 67K under budget
                    </p>
                  </div>
                  <div className="pt-4 border-t border-gray-100">
                    <p className="text-xs text-gray-600 mb-1">Average Cost/User</p>
                    <p className="text-xl font-bold text-gray-900">R$ 589</p>
                  </div>
                  <div className="pt-4 border-t border-gray-100">
                    <p className="text-xs text-gray-600 mb-1">ROI Estimate</p>
                    <p className="text-xl font-bold text-teal-600">3.8x</p>
                    <p className="text-xs text-gray-600 mt-1">
                      Productivity vs Cost
                    </p>
                  </div>
                  <div className="pt-4 border-t border-gray-100">
                    <p className="text-xs text-gray-600 mb-1">Top Consumer</p>
                    <p className="text-sm font-bold text-gray-900">Engenharia</p>
                    <p className="text-xs text-gray-600 mt-1">
                      R$ 124.5K (25.6%)
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* Shadow AI & RAG */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Shadow AI */}
        <Card>
          <div className="p-6">
            <h3 className="text-base font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Eye className="w-4 h-4 text-orange-600" />
              Shadow AI & Usage Behavior
            </h3>
            <div className="space-y-4">
              <div className="p-4 bg-orange-50 rounded-lg border border-orange-100">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-orange-900">
                    Shadow AI Index
                  </span>
                  <span className="text-2xl font-bold text-orange-600">8.2%</span>
                </div>
                <p className="text-xs text-orange-700">
                  Estimated external AI usage vs governed platform
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-gray-50 rounded-lg">
                  <p className="text-xs text-gray-600 mb-1">Active Users</p>
                  <p className="text-lg font-bold text-gray-900">847</p>
                  <p className="text-xs text-green-600">+12% vs last month</p>
                </div>
                <div className="p-3 bg-gray-50 rounded-lg">
                  <p className="text-xs text-gray-600 mb-1">After Hours</p>
                  <p className="text-lg font-bold text-gray-900">23%</p>
                  <p className="text-xs text-gray-600">Within normal</p>
                </div>
                <div className="p-3 bg-gray-50 rounded-lg">
                  <p className="text-xs text-gray-600 mb-1">External Blocked</p>
                  <p className="text-lg font-bold text-gray-900">67</p>
                  <p className="text-xs text-red-600">Attempts blocked</p>
                </div>
                <div className="p-3 bg-gray-50 rounded-lg">
                  <p className="text-xs text-gray-600 mb-1">Adoption Index</p>
                  <p className="text-lg font-bold text-teal-600">91.8%</p>
                  <p className="text-xs text-gray-600">Excellent</p>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* RAG Governance */}
        <Card>
          <div className="p-6">
            <h3 className="text-base font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Database className="w-4 h-4 text-purple-600" />
              RAG & Knowledge Governance
            </h3>
            <div className="space-y-4">
              <div className="p-4 bg-purple-50 rounded-lg border border-purple-100">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-purple-900">
                    Knowledge Reliability Score
                  </span>
                  <span className="text-2xl font-bold text-purple-600">94.7</span>
                </div>
                <p className="text-xs text-purple-700">
                  Based on search accuracy and data integrity
                </p>
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-gray-50 rounded-lg">
                  <p className="text-xs text-gray-600 mb-1">Docs Indexed</p>
                  <p className="text-lg font-bold text-gray-900">12.4K</p>
                  <p className="text-xs text-gray-600">+234 this week</p>
                </div>
                <div className="p-3 bg-gray-50 rounded-lg">
                  <p className="text-xs text-gray-600 mb-1">Search Accuracy</p>
                  <p className="text-lg font-bold text-gray-900">96.2%</p>
                  <p className="text-xs text-green-600">High precision</p>
                </div>
                <div className="p-3 bg-gray-50 rounded-lg">
                  <p className="text-xs text-gray-600 mb-1">RAG Queries</p>
                  <p className="text-lg font-bold text-gray-900">847K</p>
                  <p className="text-xs text-gray-600">Last 30 days</p>
                </div>
                <div className="p-3 bg-gray-50 rounded-lg">
                  <p className="text-xs text-gray-600 mb-1">Data Poisoning</p>
                  <p className="text-lg font-bold text-green-600">0</p>
                  <p className="text-xs text-gray-600">Threats detected</p>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Executive Summary */}
      <Card>
        <div className="p-6">
          <h3 className="text-base font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Brain className="w-4 h-4 text-teal-600" />
            AI Governance Insights
            <span className="text-xs font-normal text-gray-500">Generated by KHON.AI</span>
          </h3>
          
          <div className="space-y-4">
            <div className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
              <p className="text-sm font-semibold text-blue-900 mb-1">
                🎯 Overall Assessment: Excellent
              </p>
              <p className="text-sm text-blue-800">
                A plataforma está operando com performance otimizada. Security Risk Score em 92/100 e Compliance Score em 96/100 indicam governança robusta e madura.
              </p>
            </div>

            <div className="p-4 bg-green-50 rounded-lg border-l-4 border-green-500">
              <p className="text-sm font-semibold text-green-900 mb-1">
                ✅ Key Strengths
              </p>
              <ul className="text-sm text-green-800 space-y-1">
                <li>• Guardrails effectiveness em 96% - acima da meta corporativa</li>
                <li>• 99.8% de PII detectado e mascarado automaticamente</li>
                <li>• Claude 3 apresenta melhor performance (96 quality score, 2.1% hallucination)</li>
                <li>• Redução de 12.3% em custos de IA através de roteamento inteligente</li>
              </ul>
            </div>

            <div className="p-4 bg-yellow-50 rounded-lg border-l-4 border-yellow-500">
              <p className="text-sm font-semibold text-yellow-900 mb-1">
                ⚠️ Attention Areas
              </p>
              <ul className="text-sm text-yellow-800 space-y-1">
                <li>• Grok e Llama 3 apresentam taxas de hallucination acima de 5% - considerar ajustes</li>
                <li>• Vendas com compliance score de 94% - 2 eventos PII não mascarados</li>
                <li>• Shadow AI Index em 8.2% - oportunidade de aumentar adoção interna</li>
              </ul>
            </div>

            <div className="p-4 bg-purple-50 rounded-lg border-l-4 border-purple-500">
              <p className="text-sm font-semibold text-purple-900 mb-1">
                💡 Strategic Recommendations
              </p>
              <ul className="text-sm text-purple-800 space-y-1">
                <li>• Expandir uso de Claude 3 para casos críticos de qualidade</li>
                <li>• Implementar training adicional de guardrails para Grok e Llama</li>
                <li>• Reforçar políticas de PII no departamento de Vendas</li>
                <li>• Lançar campanha de adoção para reduzir Shadow AI para &lt;5%</li>
              </ul>
            </div>

            <div className="mt-6 flex items-center justify-between pt-4 border-t border-gray-200">
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-teal-600" />
                <span className="text-xs text-gray-600">
                  From Innovation to Governance • Powered by Oracle Cloud Infrastructure
                </span>
              </div>
              <button className="px-4 py-2 bg-teal-500 text-white rounded-lg text-sm font-medium hover:bg-teal-600 transition-colors flex items-center gap-2">
                <Download className="w-4 h-4" />
                Download Full Report
              </button>
            </div>
          </div>
        </div>
      </Card>
    </PageLayout>
  );
}
