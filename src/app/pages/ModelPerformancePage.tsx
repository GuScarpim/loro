import { useState } from "react";
import { PageLayout, Card } from "../components/khon/PageLayout";
import {
  TrendingUp,
  TrendingDown,
  Zap,
  DollarSign,
  Shield,
  AlertTriangle,
  CheckCircle,
  Activity,
  Clock,
  Target,
  Brain,
  Filter,
  Download,
  Info,
  Award,
  XCircle,
} from "lucide-react";

interface ModelData {
  name: string;
  requests: number;
  tokens: number;
  latency: number;
  cost: number;
  errorRate: number;
  fallback: number;
  quality: number;
  hallucination: number;
  guardrail: number;
  color: string;
}

export function ModelPerformancePage() {
  const [period, setPeriod] = useState("30d");
  const [area, setArea] = useState("all");

  const kpis = [
    {
      label: "Total Requests",
      value: "2.4M",
      change: 23.5,
      status: "success" as const,
      tooltip: "Total de requisições processadas em todos os modelos",
    },
    {
      label: "Total Tokens",
      value: "1.8B",
      change: 18.2,
      status: "success" as const,
      tooltip: "Volume total de tokens (input + output) processados",
    },
    {
      label: "Avg Latency",
      value: "2.1s",
      change: -8.4,
      status: "success" as const,
      tooltip: "Latência média ponderada por volume de requisições",
    },
    {
      label: "Avg Cost/1K",
      value: "R$ 0.037",
      change: -12.3,
      status: "success" as const,
      tooltip: "Custo médio por 1000 tokens considerando mix de modelos",
    },
    {
      label: "Quality Score",
      value: "93.2/100",
      change: 4.1,
      status: "success" as const,
      tooltip: "Score agregado baseado em LLM as Judge + user feedback",
    },
    {
      label: "Hallucination Risk",
      value: "3.8%",
      change: -2.1,
      status: "success" as const,
      tooltip: "% de respostas com alto risco de alucinação detectado",
    },
  ];

  const models: ModelData[] = [
    {
      name: "GPT-4",
      requests: 847000,
      tokens: 423000000,
      latency: 2.3,
      cost: 0.045,
      errorRate: 0.2,
      fallback: 0.8,
      quality: 94,
      hallucination: 3.2,
      guardrail: 2.4,
      color: "green",
    },
    {
      name: "Claude 3",
      requests: 1240000,
      tokens: 678000000,
      latency: 1.8,
      cost: 0.038,
      errorRate: 0.1,
      fallback: 0.3,
      quality: 96,
      hallucination: 2.1,
      guardrail: 1.8,
      color: "blue",
    },
    {
      name: "Gemini Pro",
      requests: 456000,
      tokens: 312000000,
      latency: 2.1,
      cost: 0.031,
      errorRate: 0.3,
      fallback: 1.2,
      quality: 92,
      hallucination: 4.5,
      guardrail: 3.1,
      color: "purple",
    },
    {
      name: "Llama 3",
      requests: 234000,
      tokens: 198000000,
      latency: 1.5,
      cost: 0.012,
      errorRate: 0.4,
      fallback: 2.1,
      quality: 88,
      hallucination: 5.8,
      guardrail: 4.2,
      color: "orange",
    },
    {
      name: "Grok",
      requests: 123000,
      tokens: 89000000,
      latency: 2.7,
      cost: 0.042,
      errorRate: 0.5,
      fallback: 2.8,
      quality: 89,
      hallucination: 6.2,
      guardrail: 4.8,
      color: "red",
    },
  ];

  const getBadge = (model: ModelData) => {
    const efficiency = model.quality / (model.cost * model.latency);
    const maxEfficiency = Math.max(...models.map(m => m.quality / (m.cost * m.latency)));
    const maxQuality = Math.max(...models.map(m => m.quality));
    
    if (model.hallucination > 5) return { label: "High Risk", color: "red" };
    if (model.quality === maxQuality) return { label: "Best Quality", color: "teal" };
    if (efficiency === maxEfficiency) return { label: "Best Efficiency", color: "green" };
    return null;
  };

  const securityData = [
    { model: "GPT-4", jailbreak: 12, injection: 8, pii: 234, moderated: 45, blocked: 18 },
    { model: "Claude 3", jailbreak: 8, injection: 5, pii: 189, moderated: 32, blocked: 12 },
    { model: "Gemini Pro", jailbreak: 15, injection: 11, pii: 156, moderated: 52, blocked: 24 },
    { model: "Llama 3", jailbreak: 23, injection: 18, pii: 98, moderated: 67, blocked: 34 },
    { model: "Grok", jailbreak: 28, injection: 21, pii: 76, moderated: 78, blocked: 42 },
  ];

  const routingData = [
    { model: "Claude 3", usage: 41.3, primary: 38.5, fallback: 2.8, saved: 89000 },
    { model: "GPT-4", usage: 28.2, primary: 26.1, fallback: 2.1, saved: 67000 },
    { model: "Gemini Pro", usage: 15.2, primary: 14.3, fallback: 0.9, saved: 34000 },
    { model: "Llama 3", usage: 7.8, primary: 6.9, fallback: 0.9, saved: 12000 },
    { model: "Grok", usage: 4.1, primary: 3.5, fallback: 0.6, saved: 5000 },
  ];

  return (
    <PageLayout maxWidth="full">
      {/* Page Title & Filters */}
      <div className="mb-8">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Model Performance
            </h1>
            <p className="text-sm text-gray-600">
              Enterprise AI Control Tower • Real-time Model Observability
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
              <option value="90d">Últimos 90 dias</option>
            </select>
            <button className="px-4 py-2 bg-teal-500 text-white rounded-lg text-sm font-medium hover:bg-teal-600 transition-colors flex items-center gap-2">
              <Download className="w-4 h-4" />
              Export Report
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

      {/* Model Comparison Panel */}
      <div className="mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          <Target className="w-5 h-5 text-teal-600" />
          Model Comparison Panel
        </h2>
        <Card>
          <div className="p-6">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-gray-200">
                    <th className="text-left py-4 px-4 text-xs font-semibold text-gray-600 uppercase">
                      Model
                    </th>
                    <th className="text-right py-4 px-4 text-xs font-semibold text-gray-600 uppercase">
                      Requests
                    </th>
                    <th className="text-right py-4 px-4 text-xs font-semibold text-gray-600 uppercase">
                      Tokens
                    </th>
                    <th className="text-right py-4 px-4 text-xs font-semibold text-gray-600 uppercase">
                      Latency
                    </th>
                    <th className="text-right py-4 px-4 text-xs font-semibold text-gray-600 uppercase">
                      Cost/1K
                    </th>
                    <th className="text-right py-4 px-4 text-xs font-semibold text-gray-600 uppercase">
                      Error
                    </th>
                    <th className="text-right py-4 px-4 text-xs font-semibold text-gray-600 uppercase">
                      Fallback
                    </th>
                    <th className="text-right py-4 px-4 text-xs font-semibold text-gray-600 uppercase">
                      Quality
                    </th>
                    <th className="text-right py-4 px-4 text-xs font-semibold text-gray-600 uppercase">
                      Hallucination
                    </th>
                    <th className="text-right py-4 px-4 text-xs font-semibold text-gray-600 uppercase">
                      Guardrail
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {models.map((model, index) => {
                    const badge = getBadge(model);
                    return (
                      <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-semibold text-gray-900">
                              {model.name}
                            </span>
                            {badge && (
                              <span className={`px-2 py-0.5 text-xs font-semibold rounded bg-${badge.color}-100 text-${badge.color}-700`}>
                                {badge.label}
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="text-right py-4 px-4">
                          <span className="text-sm text-gray-700">
                            {(model.requests / 1000).toFixed(0)}K
                          </span>
                        </td>
                        <td className="text-right py-4 px-4">
                          <span className="text-sm text-gray-700">
                            {(model.tokens / 1000000).toFixed(0)}M
                          </span>
                        </td>
                        <td className="text-right py-4 px-4">
                          <span className={`text-sm font-medium ${
                            model.latency <= 2 ? 'text-green-600' :
                            model.latency <= 2.5 ? 'text-yellow-600' : 'text-red-600'
                          }`}>
                            {model.latency}s
                          </span>
                        </td>
                        <td className="text-right py-4 px-4">
                          <span className="text-sm text-gray-700">
                            R$ {model.cost.toFixed(3)}
                          </span>
                        </td>
                        <td className="text-right py-4 px-4">
                          <span className={`text-sm font-medium ${
                            model.errorRate <= 0.2 ? 'text-green-600' :
                            model.errorRate <= 0.4 ? 'text-yellow-600' : 'text-red-600'
                          }`}>
                            {model.errorRate}%
                          </span>
                        </td>
                        <td className="text-right py-4 px-4">
                          <span className={`text-sm font-medium ${
                            model.fallback <= 1 ? 'text-green-600' :
                            model.fallback <= 2 ? 'text-yellow-600' : 'text-red-600'
                          }`}>
                            {model.fallback}%
                          </span>
                        </td>
                        <td className="text-right py-4 px-4">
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
                        <td className="text-right py-4 px-4">
                          <span className={`text-sm font-medium ${
                            model.hallucination <= 3 ? 'text-green-600' :
                            model.hallucination <= 5 ? 'text-yellow-600' : 'text-red-600'
                          }`}>
                            {model.hallucination}%
                          </span>
                        </td>
                        <td className="text-right py-4 px-4">
                          <span className="text-sm text-gray-700">
                            {model.guardrail}%
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-100">
              <div className="flex items-center gap-3">
                <Award className="w-5 h-5 text-blue-600" />
                <div>
                  <p className="text-sm font-semibold text-blue-900">
                    Claude 3 é o modelo recomendado para workloads críticos
                  </p>
                  <p className="text-xs text-blue-700 mt-1">
                    Melhor balance entre qualidade (96), latência (1.8s) e baixo risco (2.1% hallucination)
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Latency & Performance + Quality Center */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Latency Analytics */}
        <Card>
          <div className="p-6">
            <h3 className="text-base font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Clock className="w-4 h-4 text-purple-600" />
              Latency & Performance Analytics
            </h3>
            
            <div className="space-y-4 mb-6">
              {models.map((model, index) => (
                <div key={index}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">
                      {model.name}
                    </span>
                    <span className="text-sm font-bold text-gray-900">
                      {model.latency}s
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 relative h-6 bg-gray-100 rounded-lg overflow-hidden">
                      <div
                        className={`absolute left-0 top-0 h-full ${
                          model.latency <= 2 ? 'bg-green-500' :
                          model.latency <= 2.5 ? 'bg-yellow-500' : 'bg-red-500'
                        }`}
                        style={{ width: `${(model.latency / 3) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="p-3 bg-green-50 rounded-lg">
                <p className="text-xs text-green-700 mb-1">p50</p>
                <p className="text-lg font-bold text-green-900">1.8s</p>
              </div>
              <div className="p-3 bg-yellow-50 rounded-lg">
                <p className="text-xs text-yellow-700 mb-1">p90</p>
                <p className="text-lg font-bold text-yellow-900">2.4s</p>
              </div>
              <div className="p-3 bg-red-50 rounded-lg">
                <p className="text-xs text-red-700 mb-1">p99</p>
                <p className="text-lg font-bold text-red-900">3.2s</p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-gray-100">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">
                  Operational Stability Score
                </span>
                <span className="text-2xl font-bold text-teal-600">94.7</span>
              </div>
            </div>
          </div>
        </Card>

        {/* Quality & Hallucination Center */}
        <Card>
          <div className="p-6">
            <h3 className="text-base font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Brain className="w-4 h-4 text-orange-600" />
              Quality & Hallucination Center
            </h3>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="p-4 bg-teal-50 rounded-lg border border-teal-100">
                <p className="text-xs font-medium text-teal-700 uppercase mb-1">
                  LLM as Judge Score
                </p>
                <p className="text-2xl font-bold text-teal-900">4.67/5.0</p>
                <p className="text-xs text-teal-600 mt-1">Excellent</p>
              </div>
              <div className="p-4 bg-red-50 rounded-lg border border-red-100">
                <p className="text-xs font-medium text-red-700 uppercase mb-1">
                  High Risk Responses
                </p>
                <p className="text-2xl font-bold text-red-900">3.8%</p>
                <p className="text-xs text-red-600 mt-1">Under threshold</p>
              </div>
              <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-100">
                <p className="text-xs font-medium text-yellow-700 uppercase mb-1">
                  Rejected Responses
                </p>
                <p className="text-2xl font-bold text-yellow-900">2.1%</p>
                <p className="text-xs text-yellow-600 mt-1">Within target</p>
              </div>
              <div className="p-4 bg-purple-50 rounded-lg border border-purple-100">
                <p className="text-xs font-medium text-purple-700 uppercase mb-1">
                  Guardrail Corrections
                </p>
                <p className="text-2xl font-bold text-purple-900">2.8%</p>
                <p className="text-xs text-purple-600 mt-1">Active protection</p>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-gray-900 mb-3">
                Quality by Model
              </h4>
              <div className="space-y-2">
                {models.slice(0, 3).map((model, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">{model.name}</span>
                    <div className="flex items-center gap-2">
                      <div className="w-20 h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-teal-500"
                          style={{ width: `${model.quality}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium text-gray-900 w-8">
                        {model.quality}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Cost Performance Intelligence */}
      <div className="mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          <DollarSign className="w-5 h-5 text-green-600" />
          Cost Performance Intelligence
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card>
              <div className="p-6">
                <h3 className="text-base font-semibold text-gray-900 mb-4">
                  Cost vs Quality vs Latency
                </h3>
                <div className="space-y-4">
                  {models.map((model, index) => {
                    const efficiency = (model.quality / (model.cost * 10 * model.latency)).toFixed(1);
                    return (
                      <div key={index} className="p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-sm font-semibold text-gray-900">
                            {model.name}
                          </span>
                          <span className="text-sm font-bold text-teal-600">
                            Efficiency: {efficiency}
                          </span>
                        </div>
                        <div className="grid grid-cols-3 gap-3 text-xs">
                          <div>
                            <p className="text-gray-600 mb-1">Cost/1K</p>
                            <p className="font-bold text-gray-900">R$ {model.cost}</p>
                          </div>
                          <div>
                            <p className="text-gray-600 mb-1">Quality</p>
                            <p className="font-bold text-gray-900">{model.quality}/100</p>
                          </div>
                          <div>
                            <p className="text-gray-600 mb-1">Latency</p>
                            <p className="font-bold text-gray-900">{model.latency}s</p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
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
                    <p className="text-xs text-gray-600 mb-1">Total Monthly Cost</p>
                    <p className="text-2xl font-bold text-gray-900">R$ 487K</p>
                  </div>
                  <div className="pt-4 border-t border-gray-100">
                    <p className="text-xs text-gray-600 mb-1">Routing Savings</p>
                    <p className="text-xl font-bold text-green-600">R$ 207K</p>
                    <p className="text-xs text-green-600 mt-1">34% optimization</p>
                  </div>
                  <div className="pt-4 border-t border-gray-100">
                    <p className="text-xs text-gray-600 mb-1">Monthly Projection</p>
                    <p className="text-xl font-bold text-gray-900">R$ 523K</p>
                    <p className="text-xs text-gray-600 mt-1">Under budget</p>
                  </div>
                  <div className="pt-4 border-t border-gray-100">
                    <p className="text-xs text-gray-600 mb-1">Model Efficiency Index</p>
                    <p className="text-xl font-bold text-teal-600">8.7</p>
                    <p className="text-xs text-gray-600 mt-1">Quality ÷ Cost ÷ Latency</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* Routing & Fallback + Security */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Routing Analysis */}
        <Card>
          <div className="p-6">
            <h3 className="text-base font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Activity className="w-4 h-4 text-blue-600" />
              Routing & Fallback Analysis
            </h3>
            <div className="space-y-4">
              {routingData.map((item, index) => (
                <div key={index}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">
                      {item.model}
                    </span>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-gray-600">
                        Primary: {item.primary}%
                      </span>
                      <span className="text-sm font-bold text-gray-900">
                        {item.usage}%
                      </span>
                    </div>
                  </div>
                  <div className="relative h-6 bg-gray-100 rounded-lg overflow-hidden">
                    <div
                      className="absolute left-0 top-0 h-full bg-teal-500"
                      style={{ width: `${item.primary}%` }}
                    />
                    <div
                      className="absolute top-0 h-full bg-yellow-500"
                      style={{ 
                        left: `${item.primary}%`,
                        width: `${item.fallback}%` 
                      }}
                    />
                    <div className="absolute inset-0 flex items-center justify-end pr-2">
                      <span className="text-xs font-medium text-white">
                        Saved: R$ {(item.saved / 1000).toFixed(0)}K
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 pt-4 border-t border-gray-100">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">
                  AI Optimization Score
                </span>
                <span className="text-2xl font-bold text-blue-600">96.3</span>
              </div>
            </div>
          </div>
        </Card>

        {/* Security & Guardrails */}
        <Card>
          <div className="p-6">
            <h3 className="text-base font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Shield className="w-4 h-4 text-red-600" />
              Security & Guardrails Interaction
            </h3>
            <div className="space-y-3">
              {securityData.map((item, index) => {
                const total = item.jailbreak + item.injection + item.pii + item.moderated + item.blocked;
                const riskScore = 100 - ((total / 500) * 100);
                return (
                  <div key={index} className="p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-semibold text-gray-900">
                        {item.model}
                      </span>
                      <span className={`text-sm font-bold ${
                        riskScore >= 90 ? 'text-green-600' :
                        riskScore >= 80 ? 'text-yellow-600' : 'text-red-600'
                      }`}>
                        Risk: {riskScore.toFixed(0)}
                      </span>
                    </div>
                    <div className="grid grid-cols-5 gap-2 text-xs">
                      <div>
                        <p className="text-gray-600">Jailbreak</p>
                        <p className="font-bold text-red-600">{item.jailbreak}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Injection</p>
                        <p className="font-bold text-orange-600">{item.injection}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">PII</p>
                        <p className="font-bold text-purple-600">{item.pii}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Moderate</p>
                        <p className="font-bold text-yellow-600">{item.moderated}</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Blocked</p>
                        <p className="font-bold text-gray-900">{item.blocked}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mt-4 pt-4 border-t border-gray-100">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">
                  Model Risk Exposure Score
                </span>
                <span className="text-2xl font-bold text-green-600">91.8</span>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Executive AI Insights */}
      <Card>
        <div className="p-6">
          <h3 className="text-base font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Brain className="w-4 h-4 text-teal-600" />
            AI Performance Executive Summary
            <span className="text-xs font-normal text-gray-500">Auto-generated by KHON.AI</span>
          </h3>

          <div className="space-y-4">
            <div className="p-4 bg-teal-50 rounded-lg border-l-4 border-teal-500">
              <p className="text-sm font-semibold text-teal-900 mb-2">
                🏆 Most Efficient Model: Claude 3
              </p>
              <p className="text-sm text-teal-800">
                Claude 3 apresenta o melhor equilíbrio entre qualidade (96), custo (R$ 0.038/1K) e latência (1.8s). 
                Taxa de erro de apenas 0.1% e hallucination risk de 2.1% - o mais baixo de todos os modelos.
                Recomendado para 85% dos workloads corporativos.
              </p>
            </div>

            <div className="p-4 bg-red-50 rounded-lg border-l-4 border-red-500">
              <p className="text-sm font-semibold text-red-900 mb-2">
                ⚠️ Highest Risk Model: Grok
              </p>
              <p className="text-sm text-red-800">
                Grok apresenta 6.2% de hallucination risk e 0.5% de error rate - ambos acima do threshold corporativo.
                Latência de 2.7s é a mais alta. Recomenda-se uso limitado a casos não-críticos ou migração para Claude 3.
                Potencial de economia: R$ 18K/mês.
              </p>
            </div>

            <div className="p-4 bg-yellow-50 rounded-lg border-l-4 border-yellow-500">
              <p className="text-sm font-semibold text-yellow-900 mb-2">
                💡 Cost Optimization Opportunity
              </p>
              <p className="text-sm text-yellow-800">
                Llama 3 tem custo significativamente menor (R$ 0.012/1K), mas quality score de 88 e 5.8% hallucination.
                Ideal para workloads de baixo risco. Migração de 15% das requisições de Grok para Llama 3 pode economizar R$ 12K/mês
                mantendo qualidade aceitável.
              </p>
            </div>

            <div className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
              <p className="text-sm font-semibold text-blue-900 mb-2">
                📊 Strategic Recommendations
              </p>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• Aumentar roteamento para Claude 3 em cenários críticos (+15% projetado)</li>
                <li>• Reduzir uso de Grok em 40% e substituir por Claude 3 ou GPT-4</li>
                <li>• Implementar Llama 3 para casos de uso não-críticos (economia estimada: R$ 23K/mês)</li>
                <li>• Ajustar guardrails de Gemini Pro para reduzir hallucination de 4.5% para &lt;3%</li>
                <li>• Monitoring intensivo de fallback rates - manter abaixo de 1.5%</li>
              </ul>
            </div>

            <div className="mt-6 flex items-center justify-between pt-4 border-t border-gray-200">
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-teal-600" />
                <span className="text-xs text-gray-600">
                  Enterprise AI Control Tower • Powered by KHON.AI on Oracle Cloud
                </span>
              </div>
              <div className="flex gap-2">
                <button className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors flex items-center gap-2">
                  <Download className="w-4 h-4" />
                  Technical Report
                </button>
                <button className="px-4 py-2 bg-teal-500 text-white rounded-lg text-sm font-medium hover:bg-teal-600 transition-colors flex items-center gap-2">
                  <Download className="w-4 h-4" />
                  Executive Summary
                </button>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </PageLayout>
  );
}
