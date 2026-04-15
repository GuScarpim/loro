import { useState } from "react";
import { PageLayout, PageHeader, Card } from "../components/khon/PageLayout";
import {
  Shield,
  Plus,
  Edit,
  Trash2,
  Search,
  Filter,
  FileText,
  Users,
  Lock,
  AlertTriangle,
  CheckCircle,
  Clock,
  ChevronRight,
  Tag,
} from "lucide-react";

interface Policy {
  id: number;
  name: string;
  description: string;
  category: string;
  status: "active" | "draft" | "archived";
  appliesTo: string[];
  severity: "high" | "medium" | "low";
  createdBy: string;
  createdAt: string;
  lastUpdated: string;
  violations: number;
}

export function GovernancePoliciesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedStatus, setSelectedStatus] = useState<string>("all");

  const policies: Policy[] = [
    {
      id: 1,
      name: "Uso de Dados Sensíveis",
      description: "Restrições para processamento de dados pessoais e informações sensíveis",
      category: "Privacidade",
      status: "active",
      appliesTo: ["Todos os Usuários", "Assistentes de IA"],
      severity: "high",
      createdBy: "Paulo Egidio",
      createdAt: "2025-01-15",
      lastUpdated: "2025-02-18",
      violations: 0,
    },
    {
      id: 2,
      name: "Retenção de Dados",
      description: "Período de armazenamento e descarte de dados conforme LGPD",
      category: "Privacidade",
      status: "active",
      appliesTo: ["Sistema", "Bases de Conhecimento"],
      severity: "high",
      createdBy: "Maria Santos",
      createdAt: "2025-01-10",
      lastUpdated: "2025-02-15",
      violations: 0,
    },
    {
      id: 3,
      name: "Controle de Acesso por Papel",
      description: "Define permissões baseadas em papéis de usuários (RBAC)",
      category: "Segurança",
      status: "active",
      appliesTo: ["Usuários Admin", "Usuários Viewer"],
      severity: "high",
      createdBy: "João Silva",
      createdAt: "2025-01-20",
      lastUpdated: "2025-02-10",
      violations: 2,
    },
    {
      id: 4,
      name: "Auditoria de Ações",
      description: "Registro obrigatório de todas as ações críticas no sistema",
      category: "Auditoria",
      status: "active",
      appliesTo: ["Todos os Usuários", "Sistema"],
      severity: "medium",
      createdBy: "Paulo Egidio",
      createdAt: "2025-01-08",
      lastUpdated: "2025-02-05",
      violations: 0,
    },
    {
      id: 5,
      name: "Viés em Modelos de IA",
      description: "Monitoramento e prevenção de vieses em respostas de IA",
      category: "Ética",
      status: "active",
      appliesTo: ["Modelos de IA", "Assistentes"],
      severity: "medium",
      createdBy: "Ana Costa",
      createdAt: "2025-01-25",
      lastUpdated: "2025-02-01",
      violations: 1,
    },
    {
      id: 6,
      name: "Limitação de Tokens por Usuário",
      description: "Controle de uso de recursos computacionais",
      category: "Recursos",
      status: "draft",
      appliesTo: ["Usuários"],
      severity: "low",
      createdBy: "Carlos Oliveira",
      createdAt: "2025-02-10",
      lastUpdated: "2025-02-10",
      violations: 0,
    },
  ];

  const categories = [
    { value: "all", label: "Todas as Categorias" },
    { value: "Privacidade", label: "Privacidade" },
    { value: "Segurança", label: "Segurança" },
    { value: "Auditoria", label: "Auditoria" },
    { value: "Ética", label: "Ética" },
    { value: "Recursos", label: "Recursos" },
  ];

  const statuses = [
    { value: "all", label: "Todos os Status" },
    { value: "active", label: "Ativo" },
    { value: "draft", label: "Rascunho" },
    { value: "archived", label: "Arquivado" },
  ];

  const filteredPolicies = policies.filter((policy) => {
    const matchesSearch = policy.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      policy.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || policy.category === selectedCategory;
    const matchesStatus = selectedStatus === "all" || policy.status === selectedStatus;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-700";
      case "draft":
        return "bg-yellow-100 text-yellow-700";
      case "archived":
        return "bg-gray-100 text-gray-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "active":
        return "Ativo";
      case "draft":
        return "Rascunho";
      case "archived":
        return "Arquivado";
      default:
        return status;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "bg-red-100 text-red-700";
      case "medium":
        return "bg-orange-100 text-orange-700";
      case "low":
        return "bg-blue-100 text-blue-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const getSeverityLabel = (severity: string) => {
    switch (severity) {
      case "high":
        return "Alta";
      case "medium":
        return "Média";
      case "low":
        return "Baixa";
      default:
        return severity;
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Privacidade":
        return <Lock className="w-4 h-4" />;
      case "Segurança":
        return <Shield className="w-4 h-4" />;
      case "Auditoria":
        return <FileText className="w-4 h-4" />;
      case "Ética":
        return <Users className="w-4 h-4" />;
      case "Recursos":
        return <AlertTriangle className="w-4 h-4" />;
      default:
        return <FileText className="w-4 h-4" />;
    }
  };

  return (
    <PageLayout maxWidth="full">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-start justify-between">
          <PageHeader
            title="Políticas de Governança"
            subtitle="Gerencie e configure políticas de governança, segurança e conformidade"
          />
          <button className="px-4 py-2 bg-teal-500 text-white rounded-lg text-sm font-medium hover:bg-teal-600 transition-colors flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Nova Política
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card>
          <div className="p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">5</p>
                <p className="text-xs text-gray-600">Políticas Ativas</p>
              </div>
            </div>
          </div>
        </Card>

        <Card>
          <div className="p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                <Clock className="w-5 h-5 text-yellow-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">1</p>
                <p className="text-xs text-gray-600">Em Rascunho</p>
              </div>
            </div>
          </div>
        </Card>

        <Card>
          <div className="p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">3</p>
                <p className="text-xs text-gray-600">Violações Totais</p>
              </div>
            </div>
          </div>
        </Card>

        <Card>
          <div className="p-6">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center">
                <Shield className="w-5 h-5 text-teal-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">98.2%</p>
                <p className="text-xs text-gray-600">Conformidade</p>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Filters */}
      <Card className="mb-6">
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar políticas..."
                className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
              />
            </div>

            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
            >
              {categories.map((category) => (
                <option key={category.value} value={category.value}>
                  {category.label}
                </option>
              ))}
            </select>

            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
            >
              {statuses.map((status) => (
                <option key={status.value} value={status.value}>
                  {status.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </Card>

      {/* Policies List */}
      <div className="space-y-4">
        {filteredPolicies.map((policy) => (
          <Card key={policy.id} hover>
            <div className="p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                      {getCategoryIcon(policy.category)}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-base font-semibold text-gray-900">
                        {policy.name}
                      </h3>
                      <p className="text-sm text-gray-600 mt-1">
                        {policy.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 mt-4 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <Tag className="w-4 h-4" />
                      <span>{policy.category}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4" />
                      <span>{policy.appliesTo.length} grupos</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      <span>Atualizado em {new Date(policy.lastUpdated).toLocaleDateString('pt-BR')}</span>
                    </div>
                    {policy.violations > 0 && (
                      <div className="flex items-center gap-2 text-red-600">
                        <AlertTriangle className="w-4 h-4" />
                        <span>{policy.violations} violações</span>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2 mt-4">
                    <span
                      className={`px-3 py-1 ${getStatusColor(
                        policy.status
                      )} text-xs font-medium rounded-full`}
                    >
                      {getStatusLabel(policy.status)}
                    </span>
                    <span
                      className={`px-3 py-1 ${getSeverityColor(
                        policy.severity
                      )} text-xs font-medium rounded-full`}
                    >
                      Severidade: {getSeverityLabel(policy.severity)}
                    </span>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button
                    className="p-2 text-gray-600 hover:text-teal-600 hover:bg-teal-50 rounded-lg transition-colors"
                    title="Editar"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    title="Excluir"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <button
                    className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
                    title="Ver Detalhes"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {filteredPolicies.length === 0 && (
        <Card>
          <div className="p-12 text-center">
            <Shield className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Nenhuma política encontrada
            </h3>
            <p className="text-sm text-gray-600 mb-6">
              Tente ajustar os filtros ou criar uma nova política
            </p>
            <button className="px-4 py-2 bg-teal-500 text-white rounded-lg text-sm font-medium hover:bg-teal-600 transition-colors">
              Nova Política
            </button>
          </div>
        </Card>
      )}
    </PageLayout>
  );
}
