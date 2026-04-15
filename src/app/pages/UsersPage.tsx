import { useState } from "react";
import { PageLayout, PageHeader, Card } from "../components/khon/PageLayout";
import {
  Users,
  Building2,
  Briefcase,
  UsersRound,
  User,
  Search,
  Plus,
  Edit,
  Trash2,
  Shield,
  Eye,
  FileEdit,
  X,
  Check,
  ChevronRight,
  ChevronDown,
  Settings,
  DollarSign,
  Activity,
  TrendingUp,
  UserPlus,
  Lock,
  Unlock,
} from "lucide-react";

type Tab = "overview" | "groups" | "structure" | "permissions";
type PermissionLevel = "none" | "view" | "create" | "edit" | "delete" | "full";

interface Group {
  id: string;
  name: string;
  description: string;
  userCount: number;
  defaultPermissions: boolean;
}

interface OrgUnit {
  id: string;
  name: string;
  type: "company" | "directorate" | "team";
  costCenter?: string;
  parent?: string;
  children?: OrgUnit[];
  userCount: number;
}

interface Permission {
  id: string;
  module: string;
  level: PermissionLevel;
}

export function UsersPage() {
  const [activeTab, setActiveTab] = useState<Tab>("overview");
  const [searchQuery, setSearchQuery] = useState("");
  const [showCreateGroup, setShowCreateGroup] = useState(false);
  const [showCreateUser, setShowCreateUser] = useState(false);
  const [showPermissions, setShowPermissions] = useState(false);
  const [expandedNodes, setExpandedNodes] = useState<string[]>(["org-1"]);

  const [groups, setGroups] = useState<Group[]>([
    {
      id: "1",
      name: "Admin",
      description: "Administradores com acesso total",
      userCount: 5,
      defaultPermissions: true,
    },
    {
      id: "2",
      name: "Users",
      description: "Usuários padrão do sistema",
      userCount: 142,
      defaultPermissions: false,
    },
    {
      id: "3",
      name: "Financeiro",
      description: "Equipe de gestão financeira",
      userCount: 8,
      defaultPermissions: false,
    },
    {
      id: "4",
      name: "Desenvolvedores",
      description: "Equipe de desenvolvimento",
      userCount: 23,
      defaultPermissions: false,
    },
  ]);

  const orgStructure: OrgUnit = {
    id: "org-1",
    name: "KHON.AI Corporation",
    type: "company",
    userCount: 178,
    children: [
      {
        id: "dir-1",
        name: "Diretoria de Tecnologia",
        type: "directorate",
        costCenter: "CC-TEC-001",
        parent: "org-1",
        userCount: 45,
        children: [
          {
            id: "team-1",
            name: "Equipe de Backend",
            type: "team",
            costCenter: "CC-TEC-001-BE",
            parent: "dir-1",
            userCount: 12,
          },
          {
            id: "team-2",
            name: "Equipe de Frontend",
            type: "team",
            costCenter: "CC-TEC-001-FE",
            parent: "dir-1",
            userCount: 15,
          },
          {
            id: "team-3",
            name: "Equipe de DevOps",
            type: "team",
            costCenter: "CC-TEC-001-DO",
            parent: "dir-1",
            userCount: 8,
          },
        ],
      },
      {
        id: "dir-2",
        name: "Diretoria Financeira",
        type: "directorate",
        costCenter: "CC-FIN-001",
        parent: "org-1",
        userCount: 18,
        children: [
          {
            id: "team-4",
            name: "Contabilidade",
            type: "team",
            costCenter: "CC-FIN-001-CTB",
            parent: "dir-2",
            userCount: 8,
          },
          {
            id: "team-5",
            name: "Controladoria",
            type: "team",
            costCenter: "CC-FIN-001-CTR",
            parent: "dir-2",
            userCount: 6,
          },
        ],
      },
      {
        id: "dir-3",
        name: "Diretoria Comercial",
        type: "directorate",
        costCenter: "CC-COM-001",
        parent: "org-1",
        userCount: 35,
        children: [
          {
            id: "team-6",
            name: "Vendas Corporativas",
            type: "team",
            costCenter: "CC-COM-001-VND",
            parent: "dir-3",
            userCount: 20,
          },
          {
            id: "team-7",
            name: "Marketing",
            type: "team",
            costCenter: "CC-COM-001-MKT",
            parent: "dir-3",
            userCount: 15,
          },
        ],
      },
    ],
  };

  const modules = [
    { id: "users", name: "Gerenciar Usuários", category: "Administração" },
    { id: "groups", name: "Gerenciar Grupos", category: "Administração" },
    { id: "reports", name: "Acessar Relatórios", category: "Análise" },
    { id: "financial", name: "Relatórios Financeiros", category: "Financeiro" },
    { id: "tasks", name: "Criar Tarefas", category: "Produtividade" },
    { id: "projects", name: "Gerenciar Projetos", category: "Produtividade" },
    { id: "settings", name: "Configurações do Sistema", category: "Administração" },
    { id: "audit", name: "Logs de Auditoria", category: "Segurança" },
  ];

  const toggleNode = (nodeId: string) => {
    setExpandedNodes((prev) =>
      prev.includes(nodeId)
        ? prev.filter((id) => id !== nodeId)
        : [...prev, nodeId]
    );
  };

  const getIconForType = (type: string) => {
    switch (type) {
      case "company":
        return <Building2 className="w-4 h-4" />;
      case "directorate":
        return <Briefcase className="w-4 h-4" />;
      case "team":
        return <UsersRound className="w-4 h-4" />;
      default:
        return <User className="w-4 h-4" />;
    }
  };

  const renderOrgNode = (node: OrgUnit, level: number = 0) => {
    const isExpanded = expandedNodes.includes(node.id);
    const hasChildren = node.children && node.children.length > 0;

    return (
      <div key={node.id}>
        <button
          onClick={() => hasChildren && toggleNode(node.id)}
          className="w-full flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg transition-colors text-left"
          style={{ paddingLeft: `${level * 24 + 12}px` }}
        >
          {hasChildren && (
            <div className="flex-shrink-0">
              {isExpanded ? (
                <ChevronDown className="w-4 h-4 text-gray-600" />
              ) : (
                <ChevronRight className="w-4 h-4 text-gray-600" />
              )}
            </div>
          )}
          {!hasChildren && <div className="w-4" />}

          <div className={`flex-shrink-0 w-8 h-8 ${
            node.type === "company" ? "bg-purple-100 text-purple-600" :
            node.type === "directorate" ? "bg-teal-100 text-teal-600" :
            "bg-blue-100 text-blue-600"
          } rounded-lg flex items-center justify-center`}>
            {getIconForType(node.type)}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <p className="text-sm font-semibold text-gray-900 truncate">
                {node.name}
              </p>
              <span className="px-2 py-0.5 bg-gray-100 text-gray-700 text-xs font-medium rounded">
                {node.userCount} usuários
              </span>
            </div>
            {node.costCenter && (
              <div className="flex items-center gap-1 mt-1">
                <DollarSign className="w-3 h-3 text-gray-500" />
                <p className="text-xs text-gray-600">{node.costCenter}</p>
              </div>
            )}
          </div>

          <Edit className="w-4 h-4 text-gray-400 hover:text-gray-600 flex-shrink-0" />
        </button>

        {isExpanded && hasChildren && (
          <div>
            {node.children!.map((child) => renderOrgNode(child, level + 1))}
          </div>
        )}
      </div>
    );
  };

  const PermissionBadge = ({ level }: { level: PermissionLevel }) => {
    const colors: Record<PermissionLevel, string> = {
      none: "bg-gray-100 text-gray-600",
      view: "bg-blue-100 text-blue-700",
      create: "bg-green-100 text-green-700",
      edit: "bg-yellow-100 text-yellow-700",
      delete: "bg-red-100 text-red-700",
      full: "bg-purple-100 text-purple-700",
    };

    const labels: Record<PermissionLevel, string> = {
      none: "Nenhum",
      view: "Ver",
      create: "Criar",
      edit: "Editar",
      delete: "Excluir",
      full: "Completo",
    };

    return (
      <span className={`px-2 py-1 ${colors[level]} text-xs font-medium rounded`}>
        {labels[level]}
      </span>
    );
  };

  return (
    <PageLayout maxWidth="full">
      {/* Header */}
      <div className="mb-8">
        <PageHeader
          title="Gestão de Usuários"
          subtitle="Gerencie grupos, estrutura organizacional e permissões"
        />
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Tabs */}
        <div className="flex gap-2 mb-6 border-b border-gray-200">
          <button
            onClick={() => setActiveTab("overview")}
            className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === "overview"
                ? "border-teal-500 text-teal-600"
                : "border-transparent text-gray-600 hover:text-gray-900"
            }`}
          >
            Visão Geral
          </button>
          <button
            onClick={() => setActiveTab("groups")}
            className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === "groups"
                ? "border-teal-500 text-teal-600"
                : "border-transparent text-gray-600 hover:text-gray-900"
            }`}
          >
            Grupos
          </button>
          <button
            onClick={() => setActiveTab("structure")}
            className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === "structure"
                ? "border-teal-500 text-teal-600"
                : "border-transparent text-gray-600 hover:text-gray-900"
            }`}
          >
            Estrutura Organizacional
          </button>
          <button
            onClick={() => setActiveTab("permissions")}
            className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === "permissions"
                ? "border-teal-500 text-teal-600"
                : "border-transparent text-gray-600 hover:text-gray-900"
            }`}
          >
            Permissões
          </button>
        </div>

        {/* TAB: VISÃO GERAL */}
        {activeTab === "overview" && (
          <div className="space-y-6">
            {/* Cards de Resumo */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                      <Users className="w-5 h-5 text-purple-600" />
                    </div>
                    <TrendingUp className="w-4 h-4 text-green-600" />
                  </div>
                  <p className="text-2xl font-bold text-gray-900 mb-1">178</p>
                  <p className="text-sm text-gray-600">Total de Usuários</p>
                </div>
              </Card>

              <Card>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center">
                      <UsersRound className="w-5 h-5 text-teal-600" />
                    </div>
                    <Activity className="w-4 h-4 text-teal-600" />
                  </div>
                  <p className="text-2xl font-bold text-gray-900 mb-1">4</p>
                  <p className="text-sm text-gray-600">Grupos Ativos</p>
                </div>
              </Card>

              <Card>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Building2 className="w-5 h-5 text-blue-600" />
                    </div>
                    <Activity className="w-4 h-4 text-blue-600" />
                  </div>
                  <p className="text-2xl font-bold text-gray-900 mb-1">3</p>
                  <p className="text-sm text-gray-600">Diretorias</p>
                </div>
              </Card>

              <Card>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                      <Briefcase className="w-5 h-5 text-orange-600" />
                    </div>
                    <Activity className="w-4 h-4 text-orange-600" />
                  </div>
                  <p className="text-2xl font-bold text-gray-900 mb-1">7</p>
                  <p className="text-sm text-gray-600">Equipes</p>
                </div>
              </Card>
            </div>

            {/* Atividade Recente */}
            <Card>
              <div className="p-6">
                <h3 className="text-base font-semibold text-gray-900 mb-4">
                  Atividade Recente
                </h3>
                <div className="space-y-3">
                  {[
                    { user: "João Silva", action: "adicionado ao grupo", group: "Desenvolvedores", time: "2 min atrás" },
                    { user: "Maria Santos", action: "removida do grupo", group: "Financeiro", time: "15 min atrás" },
                    { user: "Carlos Oliveira", action: "criou novo grupo", group: "Marketing Digital", time: "1 hora atrás" },
                    { user: "Ana Costa", action: "atualizou permissões de", group: "Users", time: "2 horas atrás" },
                  ].map((activity, idx) => (
                    <div key={idx} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                      <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                        <User className="w-4 h-4 text-gray-600" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-gray-900">
                          <strong>{activity.user}</strong> {activity.action}{" "}
                          <strong>{activity.group}</strong>
                        </p>
                        <p className="text-xs text-gray-500">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* TAB: GRUPOS */}
        {activeTab === "groups" && (
          <div className="space-y-6">
            {/* Busca e Ações */}
            <div className="flex gap-3">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar grupos..."
                  className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
                />
              </div>
              <button
                onClick={() => setShowCreateGroup(true)}
                className="flex items-center gap-2 px-4 py-2.5 bg-teal-500 text-white rounded-lg text-sm font-medium hover:bg-teal-600 transition-colors"
              >
                <Plus className="w-4 h-4" />
                Criar Grupo
              </button>
            </div>

            {/* Permissões Padrão */}
            <Card>
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-base font-semibold text-gray-900">
                      Permissões Padrão
                    </h3>
                    <p className="text-sm text-gray-600 mt-1">
                      Aplicar para todos com permissão de 'usuário'
                    </p>
                  </div>
                  <button
                    onClick={() => setShowPermissions(true)}
                    className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
                  >
                    <Settings className="w-4 h-4" />
                    Configurar
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1.5 bg-teal-50 text-teal-700 text-xs font-medium rounded-full">
                    ✓ Ver relatórios
                  </span>
                  <span className="px-3 py-1.5 bg-teal-50 text-teal-700 text-xs font-medium rounded-full">
                    ✓ Criar tarefas
                  </span>
                  <span className="px-3 py-1.5 bg-teal-50 text-teal-700 text-xs font-medium rounded-full">
                    ✓ Gerenciar projetos
                  </span>
                </div>
              </div>
            </Card>

            {/* Lista de Grupos */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {groups
                .filter((group) =>
                  group.name.toLowerCase().includes(searchQuery.toLowerCase())
                )
                .map((group) => (
                  <Card key={group.id}>
                    <div className="p-6">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <h3 className="text-base font-semibold text-gray-900 mb-1">
                            {group.name}
                          </h3>
                          <p className="text-sm text-gray-600">
                            {group.description}
                          </p>
                        </div>
                        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                          <Edit className="w-4 h-4 text-gray-600" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4 text-gray-500" />
                          <span className="text-sm font-medium text-gray-900">
                            {group.userCount} usuários
                          </span>
                        </div>
                        {group.defaultPermissions && (
                          <span className="px-2 py-1 bg-purple-100 text-purple-700 text-xs font-medium rounded">
                            Permissões Padrão
                          </span>
                        )}
                      </div>
                    </div>
                  </Card>
                ))}
            </div>
          </div>
        )}

        {/* TAB: ESTRUTURA ORGANIZACIONAL */}
        {activeTab === "structure" && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <p className="text-sm text-gray-600">
                Visualize e gerencie a hierarquia organizacional da empresa
              </p>
              <button
                onClick={() => setShowCreateUser(true)}
                className="flex items-center gap-2 px-4 py-2.5 bg-teal-500 text-white rounded-lg text-sm font-medium hover:bg-teal-600 transition-colors"
              >
                <Plus className="w-4 h-4" />
                Adicionar Unidade
              </button>
            </div>

            <Card>
              <div className="p-6">
                {renderOrgNode(orgStructure)}
              </div>
            </Card>
          </div>
        )}

        {/* TAB: PERMISSÕES */}
        {activeTab === "permissions" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-600">
                Defina permissões granulares para módulos e funcionalidades
              </p>
              <div className="flex gap-2">
                <select className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500">
                  <option>Todos os Grupos</option>
                  <option>Admin</option>
                  <option>Users</option>
                  <option>Financeiro</option>
                  <option>Desenvolvedores</option>
                </select>
              </div>
            </div>

            <Card>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left p-4 text-sm font-semibold text-gray-900">
                        Módulo/Funcionalidade
                      </th>
                      <th className="text-center p-4 text-sm font-semibold text-gray-900">
                        Ver
                      </th>
                      <th className="text-center p-4 text-sm font-semibold text-gray-900">
                        Criar
                      </th>
                      <th className="text-center p-4 text-sm font-semibold text-gray-900">
                        Editar
                      </th>
                      <th className="text-center p-4 text-sm font-semibold text-gray-900">
                        Excluir
                      </th>
                      <th className="text-center p-4 text-sm font-semibold text-gray-900">
                        Completo
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {modules.map((module, idx) => (
                      <tr
                        key={module.id}
                        className={idx % 2 === 0 ? "bg-gray-50" : "bg-white"}
                      >
                        <td className="p-4">
                          <div>
                            <p className="text-sm font-medium text-gray-900">
                              {module.name}
                            </p>
                            <p className="text-xs text-gray-500">{module.category}</p>
                          </div>
                        </td>
                        {["view", "create", "edit", "delete", "full"].map((level) => (
                          <td key={level} className="text-center p-4">
                            <input
                              type="checkbox"
                              className="w-4 h-4 text-teal-600 border-gray-300 rounded focus:ring-teal-500"
                            />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>

            <div className="flex justify-end gap-2">
              <button className="px-4 py-2.5 bg-white border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
                Cancelar
              </button>
              <button className="px-4 py-2.5 bg-teal-500 text-white rounded-lg text-sm font-medium hover:bg-teal-600 transition-colors">
                Salvar Permissões
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Modal: Criar Grupo */}
      {showCreateGroup && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Criar Novo Grupo</h3>
                <button
                  onClick={() => setShowCreateGroup(false)}
                  className="p-1 hover:bg-gray-100 rounded transition-colors"
                >
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nome do Grupo *
                  </label>
                  <input
                    type="text"
                    placeholder="Ex: Equipe de Design"
                    className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Descrição
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Descreva o propósito deste grupo..."
                    className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Centro de Custo (opcional)
                  </label>
                  <input
                    type="text"
                    placeholder="Ex: CC-DES-001"
                    className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="default-permissions"
                    className="w-4 h-4 text-teal-600 border-gray-300 rounded focus:ring-teal-500"
                  />
                  <label htmlFor="default-permissions" className="text-sm text-gray-700">
                    Aplicar permissões padrão
                  </label>
                </div>
              </div>

              <div className="flex gap-2 mt-6">
                <button
                  onClick={() => setShowCreateGroup(false)}
                  className="flex-1 px-4 py-2.5 bg-white border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
                >
                  Cancelar
                </button>
                <button className="flex-1 px-4 py-2.5 bg-teal-500 text-white rounded-lg text-sm font-medium hover:bg-teal-600 transition-colors">
                  Criar Grupo
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </PageLayout>
  );
}
