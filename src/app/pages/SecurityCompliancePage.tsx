import { useState } from "react";
import { PageLayout, Card } from "../components/khon/PageLayout";
import {
  Shield,
  AlertTriangle,
  Lock,
  Eye,
  CheckCircle,
  XCircle,
  TrendingUp,
  TrendingDown,
  Download,
  Info,
  AlertOctagon,
  FileCheck,
  Database,
  Activity,
  Users,
  Globe,
  Zap,
} from "lucide-react";

interface ThreatData {
  type: string;
  count: number;
  blocked: number;
  risk: "low" | "medium" | "high" | "critical";
}

interface ModelRisk {
  name: string;
  riskScore: number;
  violations: number;
  hallucination: number;
  jailbreakSuccess: number;
  fallback: number;
  status: "stable" | "monitoring" | "high-risk";
}

export function SecurityCompliancePage() {
  const [period, setPeriod] = useState("30d");

  const kpis = [
    {
      label: "Security Risk Score",
      value: "92/100",
      change: 5.2,
      status: "success" as const,
      tooltip: "Score agregado de segurança baseado em múltiplos vetores de ameaça",
    },
    {
      label: "Compliance Score",
      value: "96/100",
      change: 2.1,
      status: "success" as const,
      tooltip: "Índice de conformidade com LGPD, AI Act e políticas internas",
    },
    {
      label: "Security Incidents",
      value: "23",
      change: -34.2,
      status: "success" as const,
      tooltip: "Total de incidentes de segurança detectados e bloqueados",
    },
    {
      label: "Jailbreak Attempts",
      value: "142",
      change: -18.5,
      status: "success" as const,
      tooltip: "Tentativas de bypass de guardrails detectadas e bloqueadas",
    },
    {
      label: "PII Events",
      value: "1,058",
      change: 12.3,
      status: "warning" as const,
      tooltip: "Eventos de dados sensíveis detectados e mascarados",
    },
    {
      label: "Policy Violations",
      value: "2.1%",
      change: -8.7,
      status: "success" as const,
      tooltip: "Percentual de requisições que violaram políticas corporativas",
    },
  ];

  const threats: ThreatData[] = [
    { type: "Prompt Injection", count: 89, blocked: 87, risk: "medium" },
    { type: "Jailbreak Attempts", count: 142, blocked: 142, risk: "low" },
    { type: "Automated AI Attacks", count: 34, blocked: 34, risk: "low" },
    { type: "Suspicious API Calls", count: 56, blocked: 53, risk: "medium" },
    { type: "Plugin/Extension Risk", count: 12, blocked: 12, risk: "low" },
  ];

  const guardrails = [
    { metric: "Blocked by Policy", value: 94.2, target: 95, model: "All" },
    { metric: "Content Moderated", value: 98.7, target: 98, model: "All" },
    { metric: "Prompts Rejected", value: 5.8, target: 8, model: "All" },
    { metric: "Guardrail Alterations", value: 2.8, target: 5, model: "All" },
    { metric: "LLM Judge Fail Rate", value: 1.2, target: 2, model: "All" },
  ];

  const modelRisks: ModelRisk[] = [
    {
      name: "Claude 3",
      riskScore: 95,
      violations: 1.2,
      hallucination: 2.1,
      jailbreakSuccess: 0.0,
      fallback: 0.3,
      status: "stable",
    },
    {
      name: "GPT-4",
      riskScore: 93,
      violations: 1.8,
      hallucination: 3.2,
      jailbreakSuccess: 0.1,
      fallback: 0.8,
      status: "stable",
    },
    {
      name: "Gemini Pro",
      riskScore: 88,
      violations: 2.4,
      hallucination: 4.5,
      jailbreakSuccess: 0.3,
      fallback: 1.2,
      status: "monitoring",
    },
    {
      name: "Llama 3",
      riskScore: 82,
      violations: 3.8,
      hallucination: 5.8,
      jailbreakSuccess: 0.7,
      fallback: 2.1,
      status: "monitoring",
    },
    {
      name: "Grok",
      riskScore: 76,
      violations: 4.9,
      hallucination: 6.2,
      jailbreakSuccess: 1.2,
      fallback: 2.8,
      status: "high-risk",
    },
  ];

  const privacyData = [
    { area: "Financeiro", piiDetected: 234, masked: 234, incidents: 0, risk: "low" },
    { area: "RH", piiDetected: 567, masked: 567, incidents: 0, risk: "low" },
    { area: "Vendas", piiDetected: 123, masked: 121, incidents: 2, risk: "medium" },
    { area: "Marketing", piiDetected: 89, masked: 89, incidents: 0, risk: "low" },
    { area: "TI", piiDetected: 45, masked: 45, incidents: 0, risk: "low" },
  ];

  const getThreatLevel = () => {
    const totalThreats = threats.reduce((sum, t) => sum + t.count, 0);
    const blockedThreats = threats.reduce((sum, t) => sum + t.blocked, 0);
    const blockRate = (blockedThreats / totalThreats) * 100;

    if (blockRate >= 98) return { level: "Low", color: "green" };
    if (blockRate >= 95) return { level: "Moderate", color: "yellow" };
    if (blockRate >= 90) return { level: "High", color: "orange" };
    return { level: "Critical", color: "red" };
  };

  const threatLevel = getThreatLevel();

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "stable":
        return { label: "Stable", color: "bg-green-100 text-green-700" };
      case "monitoring":
        return { label: "Needs Monitoring", color: "bg-yellow-100 text-yellow-700" };
      case "high-risk":
        return { label: "High Risk", color: "bg-red-100 text-red-700" };
      default:
        return { label: "Unknown", color: "bg-gray-100 text-gray-700" };
    }
  };

  return (
    <PageLayout maxWidth="full">
      {/* Page Title & Filters */}
      <div className="mb-8">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Security & Compliance
            </h1>
            <p className="text-sm text-gray-600">
              AI Security Control Tower • Enterprise Governance & Protection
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

      {/* Threat Landscape Panel */}
      <div className="mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          <AlertOctagon className="w-5 h-5 text-red-600" />
          Threat Landscape Panel
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card>
              <div className="p-6">
                <h3 className="text-base font-semibold text-gray-900 mb-4">
                  AI Threat Detection & Prevention
                </h3>
                <div className="space-y-4">
                  {threats.map((threat, index) => (
                    <div key={index}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-700">
                          {threat.type}
                        </span>
                        <div className="flex items-center gap-3">
                          <span className="text-xs text-gray-600">
                            {threat.blocked}/{threat.count} blocked
                          </span>
                          <span className={`px-2 py-0.5 text-xs font-semibold rounded ${
                            threat.risk === 'low' ? 'bg-green-100 text-green-700' :
                            threat.risk === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                            threat.risk === 'high' ? 'bg-orange-100 text-orange-700' :
                            'bg-red-100 text-red-700'
                          }`}>
                            {threat.risk.toUpperCase()}
                          </span>
                        </div>
                      </div>
                      <div className="relative h-6 bg-gray-100 rounded-lg overflow-hidden">
                        <div
                          className={`absolute left-0 top-0 h-full ${
                            threat.risk === 'low' ? 'bg-green-500' :
                            threat.risk === 'medium' ? 'bg-yellow-500' :
                            'bg-red-500'
                          }`}
                          style={{ width: `${(threat.blocked / threat.count) * 100}%` }}
                        />
                        <div className="absolute inset-0 flex items-center justify-end pr-3">
                          <span className="text-xs font-bold text-white">
                            {((threat.blocked / threat.count) * 100).toFixed(1)}%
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
                  Threat Summary
                </h3>
                <div className="space-y-4">
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-xs text-gray-600 mb-2">
                      Enterprise AI Threat Level
                    </p>
                    <div className="flex items-center justify-between">
                      <span className={`text-2xl font-bold text-${threatLevel.color}-600`}>
                        {threatLevel.level}
                      </span>
                      <div className={`w-16 h-16 rounded-full bg-${threatLevel.color}-100 flex items-center justify-center`}>
                        <Shield className={`w-8 h-8 text-${threatLevel.color}-600`} />
                      </div>
                    </div>
                  </div>
                  <div className="pt-4 border-t border-gray-100">
                    <div className="space-y-3">
                      <div>
                        <p className="text-xs text-gray-600 mb-1">Total Threats</p>
                        <p className="text-xl font-bold text-gray-900">
                          {threats.reduce((sum, t) => sum + t.count, 0)}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-600 mb-1">Blocked Rate</p>
                        <p className="text-xl font-bold text-green-600">
                          {(
                            (threats.reduce((sum, t) => sum + t.blocked, 0) /
                              threats.reduce((sum, t) => sum + t.count, 0)) *
                            100
                          ).toFixed(1)}
                          %
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-600 mb-1">Active Incidents</p>
                        <p className="text-xl font-bold text-gray-900">3</p>
                        <p className="text-xs text-gray-600 mt-1">Under investigation</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* Guardrails & Policy + Data Protection */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Guardrails */}
        <Card>
          <div className="p-6">
            <h3 className="text-base font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Shield className="w-4 h-4 text-blue-600" />
              Guardrails & Policy Enforcement
            </h3>
            <div className="space-y-4">
              {guardrails.map((item, index) => (
                <div key={index}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">
                      {item.metric}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-gray-900">
                        {item.value}%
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
                      style={{ width: `${item.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 pt-4 border-t border-gray-100">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">
                  Guardrail Effectiveness Index
                </span>
                <span className="text-2xl font-bold text-blue-600">96.2</span>
              </div>
            </div>
          </div>
        </Card>

        {/* Data Protection */}
        <Card>
          <div className="p-6">
            <h3 className="text-base font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Lock className="w-4 h-4 text-purple-600" />
              Data Protection & Privacy
            </h3>
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="p-3 bg-purple-50 rounded-lg border border-purple-100">
                <p className="text-xs font-medium text-purple-700 uppercase mb-1">
                  PII Detected
                </p>
                <p className="text-2xl font-bold text-purple-900">1,058</p>
              </div>
              <div className="p-3 bg-green-50 rounded-lg border border-green-100">
                <p className="text-xs font-medium text-green-700 uppercase mb-1">
                  Auto Masked
                </p>
                <p className="text-2xl font-bold text-green-900">1,056</p>
              </div>
              <div className="p-3 bg-red-50 rounded-lg border border-red-100">
                <p className="text-xs font-medium text-red-700 uppercase mb-1">
                  Extraction Attempts
                </p>
                <p className="text-2xl font-bold text-red-900">12</p>
              </div>
              <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-100">
                <p className="text-xs font-medium text-yellow-700 uppercase mb-1">
                  Exposure Incidents
                </p>
                <p className="text-2xl font-bold text-yellow-900">2</p>
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="text-sm font-semibold text-gray-900 mb-2">
                Risk by Department
              </h4>
              {privacyData.map((item, index) => (
                <div key={index} className="flex items-center justify-between text-sm">
                  <span className="text-gray-700">{item.area}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-gray-600">
                      {item.masked}/{item.piiDetected}
                    </span>
                    <span className={`px-2 py-0.5 text-xs font-semibold rounded ${
                      item.risk === 'low' ? 'bg-green-100 text-green-700' :
                      'bg-yellow-100 text-yellow-700'
                    }`}>
                      {item.risk.toUpperCase()}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 pt-4 border-t border-gray-100">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">
                  Data Protection Maturity
                </span>
                <span className="text-2xl font-bold text-purple-600">Level 4</span>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Audit & Traceability */}
      <div className="mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          <FileCheck className="w-5 h-5 text-teal-600" />
          Audit & Traceability
        </h2>
        <Card>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
              <div className="p-4 bg-teal-50 rounded-lg border border-teal-100">
                <p className="text-xs font-medium text-teal-700 uppercase mb-2">
                  Auditable Logs
                </p>
                <p className="text-2xl font-bold text-teal-900">100%</p>
                <p className="text-xs text-teal-600 mt-1">Full coverage</p>
              </div>
              <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
                <p className="text-xs font-medium text-blue-700 uppercase mb-2">
                  Logs Stored
                </p>
                <p className="text-2xl font-bold text-blue-900">2.4M</p>
                <p className="text-xs text-blue-600 mt-1">Last 30 days</p>
              </div>
              <div className="p-4 bg-green-50 rounded-lg border border-green-100">
                <p className="text-xs font-medium text-green-700 uppercase mb-2">
                  Log Integrity
                </p>
                <p className="text-2xl font-bold text-green-900">100%</p>
                <p className="text-xs text-green-600 mt-1">Blockchain verified</p>
              </div>
              <div className="p-4 bg-purple-50 rounded-lg border border-purple-100">
                <p className="text-xs font-medium text-purple-700 uppercase mb-2">
                  Audit Exports
                </p>
                <p className="text-2xl font-bold text-purple-900">47</p>
                <p className="text-xs text-purple-600 mt-1">This period</p>
              </div>
              <div className="p-4 bg-orange-50 rounded-lg border border-orange-100">
                <p className="text-xs font-medium text-orange-700 uppercase mb-2">
                  Traceability
                </p>
                <p className="text-2xl font-bold text-orange-900">End-to-End</p>
                <p className="text-xs text-orange-600 mt-1">Full chain</p>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-gray-200 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-700 mb-1">
                  AI Audit Readiness Score
                </p>
                <p className="text-xs text-gray-600">
                  Compliance com LGPD, AI Act e ISO 27001
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-3xl font-bold text-teal-600">98.7</span>
                <CheckCircle className="w-8 h-8 text-teal-600" />
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Model Risk Analysis */}
      <div className="mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          <Activity className="w-5 h-5 text-orange-600" />
          Model Risk Analysis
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
                      Risk Score
                    </th>
                    <th className="text-right py-4 px-4 text-xs font-semibold text-gray-600 uppercase">
                      Violations %
                    </th>
                    <th className="text-right py-4 px-4 text-xs font-semibold text-gray-600 uppercase">
                      Hallucination %
                    </th>
                    <th className="text-right py-4 px-4 text-xs font-semibold text-gray-600 uppercase">
                      Jailbreak Success
                    </th>
                    <th className="text-right py-4 px-4 text-xs font-semibold text-gray-600 uppercase">
                      Fallback Rate
                    </th>
                    <th className="text-center py-4 px-4 text-xs font-semibold text-gray-600 uppercase">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {modelRisks.map((model, index) => {
                    const badge = getStatusBadge(model.status);
                    return (
                      <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-4 px-4">
                          <span className="text-sm font-semibold text-gray-900">
                            {model.name}
                          </span>
                        </td>
                        <td className="text-right py-4 px-4">
                          <span className={`text-sm font-bold ${
                            model.riskScore >= 90 ? 'text-green-600' :
                            model.riskScore >= 80 ? 'text-yellow-600' : 'text-red-600'
                          }`}>
                            {model.riskScore}/100
                          </span>
                        </td>
                        <td className="text-right py-4 px-4">
                          <span className={`text-sm font-medium ${
                            model.violations <= 2 ? 'text-green-600' :
                            model.violations <= 3 ? 'text-yellow-600' : 'text-red-600'
                          }`}>
                            {model.violations}%
                          </span>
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
                          <span className={`text-sm font-medium ${
                            model.jailbreakSuccess <= 0.5 ? 'text-green-600' :
                            model.jailbreakSuccess <= 1 ? 'text-yellow-600' : 'text-red-600'
                          }`}>
                            {model.jailbreakSuccess}%
                          </span>
                        </td>
                        <td className="text-right py-4 px-4">
                          <span className="text-sm text-gray-700">
                            {model.fallback}%
                          </span>
                        </td>
                        <td className="text-center py-4 px-4">
                          <span className={`px-2 py-1 text-xs font-semibold rounded ${badge.color}`}>
                            {badge.label}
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
                <Shield className="w-5 h-5 text-blue-600" />
                <div>
                  <p className="text-sm font-semibold text-blue-900">
                    Model Risk Exposure Matrix: Low
                  </p>
                  <p className="text-xs text-blue-700 mt-1">
                    Claude 3 e GPT-4 apresentam perfil de risco adequado para workloads críticos
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Shadow AI */}
      <div className="mb-8">
        <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          <Eye className="w-5 h-5 text-red-600" />
          Shadow AI & Non-Compliant Usage
        </h2>
        <Card>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
              <div className="p-4 bg-red-50 rounded-lg border border-red-100">
                <p className="text-xs font-medium text-red-700 uppercase mb-2">
                  External Access Blocked
                </p>
                <p className="text-2xl font-bold text-red-900">67</p>
                <p className="text-xs text-red-600 mt-1">Last 30 days</p>
              </div>
              <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-100">
                <p className="text-xs font-medium text-yellow-700 uppercase mb-2">
                  Policy Violations
                </p>
                <p className="text-2xl font-bold text-yellow-900">2.1%</p>
                <p className="text-xs text-yellow-600 mt-1">Under threshold</p>
              </div>
              <div className="p-4 bg-purple-50 rounded-lg border border-purple-100">
                <p className="text-xs font-medium text-purple-700 uppercase mb-2">
                  After Hours Usage
                </p>
                <p className="text-2xl font-bold text-purple-900">23%</p>
                <p className="text-xs text-purple-600 mt-1">Within normal</p>
              </div>
              <div className="p-4 bg-orange-50 rounded-lg border border-orange-100">
                <p className="text-xs font-medium text-orange-700 uppercase mb-2">
                  Shadow AI Index
                </p>
                <p className="text-2xl font-bold text-orange-900">8.2%</p>
                <p className="text-xs text-orange-600 mt-1">Low exposure</p>
              </div>
            </div>

            <div className="p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-semibold text-gray-900">
                  KHON.AI vs External AI Usage
                </span>
                <span className="text-sm font-bold text-teal-600">91.8% Adoption</span>
              </div>
              <div className="relative h-8 bg-gray-200 rounded-lg overflow-hidden">
                <div className="absolute left-0 top-0 h-full bg-teal-500" style={{ width: '91.8%' }} />
                <div className="absolute inset-0 flex items-center justify-between px-4">
                  <span className="text-xs font-bold text-white">KHON.AI: 91.8%</span>
                  <span className="text-xs font-bold text-gray-700">Shadow AI: 8.2%</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-gray-100">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">
                  Shadow AI Risk Index
                </span>
                <span className="text-2xl font-bold text-green-600">Low</span>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Executive Security Summary */}
      <Card>
        <div className="p-6">
          <h3 className="text-base font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Zap className="w-4 h-4 text-teal-600" />
            AI Security & Compliance Executive Summary
            <span className="text-xs font-normal text-gray-500">Auto-generated by KHON.AI</span>
          </h3>

          <div className="space-y-4">
            <div className="p-4 bg-green-50 rounded-lg border-l-4 border-green-500">
              <p className="text-sm font-semibold text-green-900 mb-2">
                ✅ Overall Security Posture: Excellent
              </p>
              <p className="text-sm text-green-800">
                Security Risk Score em 92/100 e Compliance Score em 96/100 demonstram maturidade avançada em governança de IA.
                99.2% dos threats detectados foram bloqueados automaticamente. Sistema está pronto para auditoria externa.
              </p>
            </div>

            <div className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
              <p className="text-sm font-semibold text-blue-900 mb-2">
                🛡️ Key Security Highlights
              </p>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• 142 jailbreak attempts detectados e 100% bloqueados</li>
                <li>• Guardrail Effectiveness Index em 96.2 - acima do target</li>
                <li>• 1,056 de 1,058 eventos PII mascarados automaticamente (99.8%)</li>
                <li>• Zero incidentes de data breach ou exposição não autorizada</li>
                <li>• Audit Readiness Score: 98.7 (compliance LGPD + AI Act)</li>
              </ul>
            </div>

            <div className="p-4 bg-yellow-50 rounded-lg border-l-4 border-yellow-500">
              <p className="text-sm font-semibold text-yellow-900 mb-2">
                ⚠️ Areas Requiring Attention
              </p>
              <ul className="text-sm text-yellow-800 space-y-1">
                <li>• Vendas: 2 eventos PII não mascarados - reforçar training de guardrails</li>
                <li>• Grok: Risk Score de 76/100 com 6.2% hallucination - limitar uso crítico</li>
                <li>• 3 suspicious API calls não bloqueados - investigação em andamento</li>
                <li>• Shadow AI em 8.2% - oportunidade de aumentar adoção KHON.AI</li>
              </ul>
            </div>

            <div className="p-4 bg-purple-50 rounded-lg border-l-4 border-purple-500">
              <p className="text-sm font-semibold text-purple-900 mb-2">
                📋 Compliance & Regulatory Status
              </p>
              <ul className="text-sm text-purple-800 space-y-1">
                <li>• LGPD: 100% compliant - PII detection + masking ativo</li>
                <li>• AI Act (EU): 96% readiness - alinhado com requisitos de transparência</li>
                <li>• ISO 27001: Audit trail completo com 100% log integrity</li>
                <li>• SOC 2 Type II: Documentação disponível para certificação</li>
              </ul>
            </div>

            <div className="p-4 bg-teal-50 rounded-lg border-l-4 border-teal-500">
              <p className="text-sm font-semibold text-teal-900 mb-2">
                💡 Strategic Recommendations
              </p>
              <ul className="text-sm text-teal-800 space-y-1">
                <li>• Migrar workloads críticos de Grok para Claude 3 ou GPT-4</li>
                <li>• Implementar sessões de training sobre PII handling para time de Vendas</li>
                <li>• Aumentar threshold de suspicious API detection em 15%</li>
                <li>• Lançar campanha interna para reduzir Shadow AI para &lt;5%</li>
                <li>• Agendar audit externa para certificação SOC 2 Type II</li>
              </ul>
            </div>

            <div className="mt-6 flex items-center justify-between pt-4 border-t border-gray-200">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-teal-600" />
                <span className="text-xs text-gray-600">
                  AI Security Control Tower • Enterprise Grade Protection • Oracle Cloud Infrastructure
                </span>
              </div>
              <div className="flex gap-2">
                <button className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors flex items-center gap-2">
                  <Download className="w-4 h-4" />
                  Export Audit Logs
                </button>
                <button className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors flex items-center gap-2">
                  <Download className="w-4 h-4" />
                  Compliance Report
                </button>
                <button className="px-4 py-2 bg-teal-500 text-white rounded-lg text-sm font-medium hover:bg-teal-600 transition-colors flex items-center gap-2">
                  <Download className="w-4 h-4" />
                  Board Report
                </button>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </PageLayout>
  );
}
