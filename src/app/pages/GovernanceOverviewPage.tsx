import { PageLayout, PageHeader, Card } from "../components/khon/PageLayout";
import {
  Shield,
  Users,
  FileText,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Clock,
  Activity,
} from "lucide-react";

export function GovernanceOverviewPage() {
  const stats = [
    {
      label: "Políticas Ativas",
      value: "12",
      icon: <Shield className="w-5 h-5" />,
      color: "teal",
      change: "+2",
      changeType: "positive",
    },
    {
      label: "Usuários Conformes",
      value: "156",
      icon: <Users className="w-5 h-5" />,
      color: "green",
      change: "+8",
      changeType: "positive",
    },
    {
      label: "Violações Detectadas",
      value: "3",
      icon: <AlertTriangle className="w-5 h-5" />,
      color: "orange",
      change: "-2",
      changeType: "positive",
    },
    {
      label: "Taxa de Conformidade",
      value: "98.2%",
      icon: <TrendingUp className="w-5 h-5" />,
      color: "blue",
      change: "+1.5%",
      changeType: "positive",
    },
  ];

  const recentActivities = [
    {
      id: 1,
      type: "policy",
      title: "Nova política criada: Uso de Dados Sensíveis",
      user: "Paulo Egidio",
      time: "Há 2 horas",
      icon: <FileText className="w-4 h-4" />,
      color: "teal",
    },
    {
      id: 2,
      type: "compliance",
      title: "Auditoria de conformidade concluída",
      user: "Sistema",
      time: "Há 5 horas",
      icon: <CheckCircle className="w-4 h-4" />,
      color: "green",
    },
    {
      id: 3,
      type: "violation",
      title: "Tentativa de acesso não autorizado detectada",
      user: "João Silva",
      time: "Há 1 dia",
      icon: <AlertTriangle className="w-4 h-4" />,
      color: "orange",
    },
    {
      id: 4,
      type: "policy",
      title: "Política atualizada: Retenção de Dados",
      user: "Maria Santos",
      time: "Há 2 dias",
      icon: <FileText className="w-4 h-4" />,
      color: "teal",
    },
  ];

  const complianceAreas = [
    {
      id: 1,
      name: "Privacidade de Dados",
      status: "compliant",
      score: 98,
      policies: 5,
    },
    {
      id: 2,
      name: "Segurança de Acesso",
      status: "compliant",
      score: 96,
      policies: 4,
    },
    {
      id: 3,
      name: "Auditoria e Logs",
      status: "warning",
      score: 85,
      policies: 3,
    },
    {
      id: 4,
      name: "Uso Ético de IA",
      status: "compliant",
      score: 100,
      policies: 2,
    },
  ];

  const getColorClasses = (color: string) => {
    const colors: Record<string, string> = {
      teal: "bg-teal-100 text-teal-600",
      green: "bg-green-100 text-green-600",
      orange: "bg-orange-100 text-orange-600",
      blue: "bg-blue-100 text-blue-600",
    };
    return colors[color] || "bg-gray-100 text-gray-600";
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "compliant":
        return "bg-green-100 text-green-700";
      case "warning":
        return "bg-orange-100 text-orange-700";
      case "violation":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "compliant":
        return "Conforme";
      case "warning":
        return "Atenção";
      case "violation":
        return "Violação";
      default:
        return "Desconhecido";
    }
  };

  return (
    <PageLayout maxWidth="full">
      {/* Header */}
      <div className="mb-8">
        <PageHeader
          title="Governança - Overview"
          subtitle="Visão geral de políticas, conformidade e atividades de governança"
        />
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <Card key={index}>
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-10 h-10 ${getColorClasses(stat.color)} rounded-lg flex items-center justify-center`}>
                  {stat.icon}
                </div>
                <span
                  className={`text-xs font-medium ${
                    stat.changeType === "positive"
                      ? "text-green-600"
                      : "text-red-600"
                  }`}
                >
                  {stat.change}
                </span>
              </div>
              <p className="text-2xl font-bold text-gray-900 mb-1">
                {stat.value}
              </p>
              <p className="text-sm text-gray-600">{stat.label}</p>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Compliance Areas */}
        <div className="lg:col-span-2">
          <Card>
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900">
                  Áreas de Conformidade
                </h3>
                <button className="text-sm text-teal-600 hover:text-teal-700 font-medium">
                  Ver Todas
                </button>
              </div>

              <div className="space-y-4">
                {complianceAreas.map((area) => (
                  <div
                    key={area.id}
                    className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex-1">
                        <h4 className="text-sm font-semibold text-gray-900 mb-1">
                          {area.name}
                        </h4>
                        <p className="text-xs text-gray-600">
                          {area.policies} políticas ativas
                        </p>
                      </div>
                      <span
                        className={`px-3 py-1 ${getStatusColor(
                          area.status
                        )} text-xs font-medium rounded-full`}
                      >
                        {getStatusLabel(area.status)}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="flex-1 bg-gray-200 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full ${
                            area.score >= 95
                              ? "bg-green-500"
                              : area.score >= 80
                              ? "bg-orange-500"
                              : "bg-red-500"
                          }`}
                          style={{ width: `${area.score}%` }}
                        />
                      </div>
                      <span className="text-sm font-semibold text-gray-900 w-12 text-right">
                        {area.score}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>

        {/* Recent Activities */}
        <div className="lg:col-span-1">
          <Card>
            <div className="p-6">
              <div className="flex items-center gap-2 mb-6">
                <Activity className="w-5 h-5 text-gray-600" />
                <h3 className="text-lg font-semibold text-gray-900">
                  Atividades Recentes
                </h3>
              </div>

              <div className="space-y-4">
                {recentActivities.map((activity) => (
                  <div key={activity.id} className="flex gap-3">
                    <div
                      className={`w-8 h-8 ${getColorClasses(
                        activity.color
                      )} rounded-lg flex items-center justify-center flex-shrink-0`}
                    >
                      {activity.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 mb-1">
                        {activity.title}
                      </p>
                      <div className="flex items-center gap-2 text-xs text-gray-600">
                        <span>{activity.user}</span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {activity.time}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <button className="w-full mt-6 px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
                Ver Todas as Atividades
              </button>
            </div>
          </Card>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-6">
        <Card>
          <div className="p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Ações Rápidas
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <button className="p-4 bg-white border border-gray-300 rounded-lg text-left hover:border-teal-500 hover:bg-teal-50 transition-all group">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center group-hover:bg-teal-200 transition-colors">
                    <FileText className="w-5 h-5 text-teal-600" />
                  </div>
                  <h4 className="text-sm font-semibold text-gray-900">
                    Criar Nova Política
                  </h4>
                </div>
                <p className="text-xs text-gray-600">
                  Defina novas regras de governança
                </p>
              </button>

              <button className="p-4 bg-white border border-gray-300 rounded-lg text-left hover:border-teal-500 hover:bg-teal-50 transition-all group">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                    <Activity className="w-5 h-5 text-blue-600" />
                  </div>
                  <h4 className="text-sm font-semibold text-gray-900">
                    Executar Auditoria
                  </h4>
                </div>
                <p className="text-xs text-gray-600">
                  Verifique a conformidade do sistema
                </p>
              </button>

              <button className="p-4 bg-white border border-gray-300 rounded-lg text-left hover:border-teal-500 hover:bg-teal-50 transition-all group">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center group-hover:bg-purple-200 transition-colors">
                    <Shield className="w-5 h-5 text-purple-600" />
                  </div>
                  <h4 className="text-sm font-semibold text-gray-900">
                    Relatório de Conformidade
                  </h4>
                </div>
                <p className="text-xs text-gray-600">
                  Gere relatórios detalhados
                </p>
              </button>
            </div>
          </div>
        </Card>
      </div>
    </PageLayout>
  );
}
