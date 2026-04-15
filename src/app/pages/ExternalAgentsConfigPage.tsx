import { useState } from "react";
import { 
  Plus, 
  Search, 
  Edit, 
  Trash2, 
  X,
  Check,
  Eye,
  Play,
  Building2,
  Briefcase,
  Users as UsersIcon,
  User as UserIcon,
  ChevronDown
} from "lucide-react";
import { PageLayout, PageHeader, Card } from "../components/khon/PageLayout";
import { PrimaryButton } from "../components/khon/PrimaryButton";

interface Connection {
  id: number;
  provider: string;
  name: string;
  apiKey: string;
  url: string;
  user: string;
  createdAt: string;
}

interface Agent {
  id: number;
  connectionId: number;
  name: string;
  description: string;
  status: "active" | "inactive";
}

interface Permission {
  type: "diretoria" | "area" | "gerencia" | "equipe" | "pessoa";
  id: string;
  name: string;
  canRead: boolean;
  canExecute: boolean;
}

// Provider logos and info
const providers = [
  { 
    id: "aws", 
    name: "AWS Bedrock", 
    logo: "🟠",
    defaultUrl: "https://bedrock.amazonaws.com"
  },
  { 
    id: "google", 
    name: "Google Vertex AI", 
    logo: "🔵",
    defaultUrl: "https://vertexai.googleapis.com"
  },
  { 
    id: "azure", 
    name: "Azure AI", 
    logo: "🔷",
    defaultUrl: "https://azure.microsoft.com/ai"
  },
  { 
    id: "oracle", 
    name: "Oracle AI", 
    logo: "🔴",
    defaultUrl: "https://cloud.oracle.com/ai"
  },
  { 
    id: "langchain", 
    name: "LangChain", 
    logo: "🟢",
    defaultUrl: "https://api.langchain.com"
  },
  { 
    id: "agno", 
    name: "Agno", 
    logo: "🟣",
    defaultUrl: "https://api.agno.ai"
  }
];

// Mock data
const mockConnections: Connection[] = [
  {
    id: 1,
    provider: "aws",
    name: "AWS Production",
    apiKey: "AKIA...XYZ123",
    url: "https://bedrock.amazonaws.com",
    user: "admin@empresa.com",
    createdAt: "2024-01-15"
  },
  {
    id: 2,
    provider: "google",
    name: "Google Vertex - Marketing",
    apiKey: "AIza...ABC789",
    url: "https://vertexai.googleapis.com",
    user: "marketing@empresa.com",
    createdAt: "2024-02-10"
  }
];

const mockAgents: Agent[] = [
  {
    id: 1,
    connectionId: 1,
    name: "Claude 3 Opus Agent",
    description: "Agent para análise de documentos",
    status: "active"
  },
  {
    id: 2,
    connectionId: 1,
    name: "Titan Text Agent",
    description: "Agent para geração de conteúdo",
    status: "active"
  },
  {
    id: 3,
    connectionId: 2,
    name: "PaLM 2 Agent",
    description: "Agent para análise preditiva",
    status: "active"
  }
];

const mockHierarchy = {
  diretorias: [
    { id: "dir-1", name: "Diretoria de TI" },
    { id: "dir-2", name: "Diretoria Financeira" },
    { id: "dir-3", name: "Diretoria de Marketing" }
  ],
  areas: [
    { id: "area-1", diretoriaId: "dir-1", name: "Infraestrutura" },
    { id: "area-2", diretoriaId: "dir-1", name: "Desenvolvimento" },
    { id: "area-3", diretoriaId: "dir-2", name: "Contabilidade" }
  ],
  gerencias: [
    { id: "ger-1", areaId: "area-1", name: "Gerência de Redes" },
    { id: "ger-2", areaId: "area-2", name: "Gerência de Software" }
  ],
  equipes: [
    { id: "eq-1", gerenciaId: "ger-1", name: "Equipe DevOps" },
    { id: "eq-2", gerenciaId: "ger-2", name: "Equipe Frontend" }
  ],
  pessoas: [
    { id: "usr-1", equipeId: "eq-1", name: "Paulo Egidio", email: "paulo@empresa.com" },
    { id: "usr-2", equipeId: "eq-1", name: "Gustavo Scarpim", email: "gustavo@empresa.com" },
    { id: "usr-3", equipeId: "eq-2", name: "Maria Silva", email: "maria@empresa.com" }
  ]
};

export function ExternalAgentsConfigPage() {
  const [activeTab, setActiveTab] = useState<"connection" | "authorization">("connection");
  
  // Connection Tab State
  const [connections, setConnections] = useState<Connection[]>(mockConnections);
  const [showConnectionForm, setShowConnectionForm] = useState(false);
  const [editingConnection, setEditingConnection] = useState<Connection | null>(null);
  const [connectionForm, setConnectionForm] = useState({
    provider: "",
    name: "",
    apiKey: "",
    url: "",
    user: ""
  });

  // Authorization Tab State
  const [selectedConnectionId, setSelectedConnectionId] = useState<number | null>(null);
  const [selectedAgentId, setSelectedAgentId] = useState<number | null>(null);
  const [permissions, setPermissions] = useState<Permission[]>([]);
  const [expandedSections, setExpandedSections] = useState<string[]>(["diretorias"]);

  // Connection Tab Functions
  const handleAddConnection = () => {
    setEditingConnection(null);
    setConnectionForm({
      provider: "",
      name: "",
      apiKey: "",
      url: "",
      user: ""
    });
    setShowConnectionForm(true);
  };

  const handleEditConnection = (connection: Connection) => {
    setEditingConnection(connection);
    setConnectionForm({
      provider: connection.provider,
      name: connection.name,
      apiKey: connection.apiKey,
      url: connection.url,
      user: connection.user
    });
    setShowConnectionForm(true);
  };

  const handleSaveConnection = () => {
    if (editingConnection) {
      setConnections(connections.map(c => 
        c.id === editingConnection.id 
          ? { ...c, ...connectionForm }
          : c
      ));
    } else {
      const newConnection: Connection = {
        id: connections.length + 1,
        ...connectionForm,
        createdAt: new Date().toISOString().split('T')[0]
      };
      setConnections([...connections, newConnection]);
    }
    setShowConnectionForm(false);
    setEditingConnection(null);
  };

  const handleDeleteConnection = (id: number) => {
    if (window.confirm("Tem certeza que deseja excluir esta conexão?")) {
      setConnections(connections.filter(c => c.id !== id));
    }
  };

  const handleProviderChange = (providerId: string) => {
    const provider = providers.find(p => p.id === providerId);
    if (provider) {
      setConnectionForm({
        ...connectionForm,
        provider: providerId,
        url: provider.defaultUrl
      });
    }
  };

  // Authorization Tab Functions
  const filteredAgents = selectedConnectionId 
    ? mockAgents.filter(a => a.connectionId === selectedConnectionId)
    : [];

  const toggleSection = (section: string) => {
    setExpandedSections(prev => 
      prev.includes(section) 
        ? prev.filter(s => s !== section)
        : [...prev, section]
    );
  };

  const togglePermission = (id: string, type: "read" | "execute") => {
    setPermissions(prev => {
      const existing = prev.find(p => p.id === id);
      if (existing) {
        return prev.map(p => p.id === id 
          ? { ...p, [type === "read" ? "canRead" : "canExecute"]: !p[type === "read" ? "canRead" : "canExecute"] }
          : p
        );
      }
      return prev;
    });
  };

  const getProviderLogo = (providerId: string) => {
    return providers.find(p => p.id === providerId)?.logo || "📦";
  };

  const getProviderName = (providerId: string) => {
    return providers.find(p => p.id === providerId)?.name || providerId;
  };

  return (
    <PageLayout maxWidth="4xl">
      <PageHeader
        title="Configuração de Agentes Externos"
        subtitle="Gerencie conexões e permissões de agentes externos"
      />

      {/* Tabs */}
      <div className="mb-6 border-b border-gray-200">
        <div className="flex gap-6">
          <button
            onClick={() => setActiveTab("connection")}
            className={`pb-3 px-1 font-medium text-sm transition-colors relative ${
              activeTab === "connection"
                ? "text-teal-600"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            Conexão
            {activeTab === "connection" && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-teal-600" />
            )}
          </button>
          <button
            onClick={() => setActiveTab("authorization")}
            className={`pb-3 px-1 font-medium text-sm transition-colors relative ${
              activeTab === "authorization"
                ? "text-teal-600"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            Autorização
            {activeTab === "authorization" && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-teal-600" />
            )}
          </button>
        </div>
      </div>

      {/* Connection Tab */}
      {activeTab === "connection" && (
        <div className="space-y-6">
          {/* Header Actions */}
          <div className="flex justify-between items-center">
            <p className="text-sm text-gray-600">
              {connections.length} conexão(ões) configurada(s)
            </p>
            <PrimaryButton
              icon={<Plus className="w-4 h-4" />}
              onClick={handleAddConnection}
              size="sm"
            >
              Nova Conexão
            </PrimaryButton>
          </div>

          {/* Connections Table */}
          <Card padding="none">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Provedor
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Nome
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      API Key
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      URL
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Usuário
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Ações
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {connections.length > 0 ? (
                    connections.map((conn) => (
                      <tr key={conn.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <span className="text-2xl">{getProviderLogo(conn.provider)}</span>
                            <span className="text-sm font-medium text-gray-900">
                              {getProviderName(conn.provider)}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-700">
                          {conn.name}
                        </td>
                        <td className="px-6 py-4">
                          <code className="text-xs bg-gray-100 px-2 py-1 rounded text-gray-600">
                            {conn.apiKey}
                          </code>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600 max-w-xs truncate">
                          {conn.url}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                          {conn.user}
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex justify-end gap-2">
                            <button
                              onClick={() => handleEditConnection(conn)}
                              className="p-2 text-gray-400 hover:text-teal-600 hover:bg-teal-50 rounded-lg transition-colors"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteConnection(conn.id)}
                              className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={6} className="px-6 py-12 text-center">
                        <p className="text-sm text-gray-500">Nenhuma conexão configurada</p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </Card>

          {/* Connection Form Modal */}
          {showConnectionForm && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
              <Card className="max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-gray-900">
                      {editingConnection ? "Editar Conexão" : "Nova Conexão"}
                    </h3>
                    <button
                      onClick={() => setShowConnectionForm(false)}
                      className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="space-y-4">
                    {/* Provider Selection */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Provedor *
                      </label>
                      <div className="grid grid-cols-3 gap-3">
                        {providers.map((provider) => (
                          <button
                            key={provider.id}
                            onClick={() => handleProviderChange(provider.id)}
                            className={`p-4 border-2 rounded-lg transition-colors ${
                              connectionForm.provider === provider.id
                                ? "border-teal-500 bg-teal-50"
                                : "border-gray-200 hover:border-gray-300"
                            }`}
                          >
                            <div className="text-3xl mb-2">{provider.logo}</div>
                            <p className="text-xs font-medium text-gray-900">{provider.name}</p>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Name */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Nome da Conexão *
                      </label>
                      <input
                        type="text"
                        value={connectionForm.name}
                        onChange={(e) => setConnectionForm({ ...connectionForm, name: e.target.value })}
                        placeholder="Ex: AWS Production, Google Dev..."
                        className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
                      />
                    </div>

                    {/* API Key */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        API Key *
                      </label>
                      <input
                        type="text"
                        value={connectionForm.apiKey}
                        onChange={(e) => setConnectionForm({ ...connectionForm, apiKey: e.target.value })}
                        placeholder="Cole sua API key aqui..."
                        className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 font-mono"
                      />
                    </div>

                    {/* URL */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        URL do Endpoint *
                      </label>
                      <input
                        type="text"
                        value={connectionForm.url}
                        onChange={(e) => setConnectionForm({ ...connectionForm, url: e.target.value })}
                        placeholder="https://..."
                        className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
                      />
                    </div>

                    {/* User */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Usuário *
                      </label>
                      <input
                        type="text"
                        value={connectionForm.user}
                        onChange={(e) => setConnectionForm({ ...connectionForm, user: e.target.value })}
                        placeholder="usuario@empresa.com"
                        className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
                      />
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
                    <button
                      onClick={() => setShowConnectionForm(false)}
                      className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      Cancelar
                    </button>
                    <PrimaryButton
                      onClick={handleSaveConnection}
                      disabled={!connectionForm.provider || !connectionForm.name || !connectionForm.apiKey || !connectionForm.url || !connectionForm.user}
                      icon={<Check className="w-4 h-4" />}
                    >
                      {editingConnection ? "Salvar Alterações" : "Criar Conexão"}
                    </PrimaryButton>
                  </div>
                </div>
              </Card>
            </div>
          )}
        </div>
      )}

      {/* Authorization Tab */}
      {activeTab === "authorization" && (
        <div className="space-y-6">
          {/* Connection Filter */}
          <Card>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Selecione a Conexão
                </label>
                <select
                  value={selectedConnectionId || ""}
                  onChange={(e) => {
                    setSelectedConnectionId(Number(e.target.value) || null);
                    setSelectedAgentId(null);
                  }}
                  className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
                >
                  <option value="">Escolha uma conexão...</option>
                  {connections.map((conn) => (
                    <option key={conn.id} value={conn.id}>
                      {getProviderName(conn.provider)} - {conn.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Agent Selection */}
              {selectedConnectionId && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Selecione o Agente
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {filteredAgents.map((agent) => (
                      <button
                        key={agent.id}
                        onClick={() => setSelectedAgentId(agent.id)}
                        className={`p-4 border-2 rounded-lg text-left transition-colors ${
                          selectedAgentId === agent.id
                            ? "border-teal-500 bg-teal-50"
                            : "border-gray-200 hover:border-gray-300"
                        }`}
                      >
                        <h4 className="font-medium text-gray-900 text-sm mb-1">{agent.name}</h4>
                        <p className="text-xs text-gray-600">{agent.description}</p>
                        <span className={`inline-block mt-2 px-2 py-0.5 text-xs rounded ${
                          agent.status === "active" 
                            ? "bg-green-100 text-green-700" 
                            : "bg-gray-100 text-gray-600"
                        }`}>
                          {agent.status === "active" ? "Ativo" : "Inativo"}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </Card>

          {/* Permissions Hierarchy */}
          {selectedAgentId && (
            <Card>
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-4 border-b border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Gerenciar Permissões
                  </h3>
                  <div className="flex gap-4 text-xs text-gray-600">
                    <div className="flex items-center gap-2">
                      <Eye className="w-4 h-4" />
                      <span>Leitura</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Play className="w-4 h-4" />
                      <span>Execução</span>
                    </div>
                  </div>
                </div>

                {/* Diretorias */}
                <div>
                  <button
                    onClick={() => toggleSection("diretorias")}
                    className="w-full flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <Building2 className="w-5 h-5 text-gray-600" />
                      <span className="font-medium text-gray-900">Diretorias</span>
                      <span className="text-xs text-gray-500">({mockHierarchy.diretorias.length})</span>
                    </div>
                    <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${
                      expandedSections.includes("diretorias") ? "rotate-180" : ""
                    }`} />
                  </button>
                  
                  {expandedSections.includes("diretorias") && (
                    <div className="mt-2 space-y-2 ml-4">
                      {mockHierarchy.diretorias.map((dir) => (
                        <div key={dir.id} className="flex items-center justify-between p-3 bg-white border border-gray-200 rounded-lg">
                          <span className="text-sm text-gray-700">{dir.name}</span>
                          <div className="flex gap-3">
                            <label className="flex items-center gap-2 cursor-pointer">
                              <input
                                type="checkbox"
                                className="w-4 h-4 text-teal-600 rounded focus:ring-teal-500"
                                onChange={() => togglePermission(dir.id, "read")}
                              />
                              <Eye className="w-4 h-4 text-gray-400" />
                            </label>
                            <label className="flex items-center gap-2 cursor-pointer">
                              <input
                                type="checkbox"
                                className="w-4 h-4 text-teal-600 rounded focus:ring-teal-500"
                                onChange={() => togglePermission(dir.id, "execute")}
                              />
                              <Play className="w-4 h-4 text-gray-400" />
                            </label>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Áreas */}
                <div>
                  <button
                    onClick={() => toggleSection("areas")}
                    className="w-full flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <Briefcase className="w-5 h-5 text-gray-600" />
                      <span className="font-medium text-gray-900">Áreas</span>
                      <span className="text-xs text-gray-500">({mockHierarchy.areas.length})</span>
                    </div>
                    <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${
                      expandedSections.includes("areas") ? "rotate-180" : ""
                    }`} />
                  </button>
                  
                  {expandedSections.includes("areas") && (
                    <div className="mt-2 space-y-2 ml-4">
                      {mockHierarchy.areas.map((area) => (
                        <div key={area.id} className="flex items-center justify-between p-3 bg-white border border-gray-200 rounded-lg">
                          <span className="text-sm text-gray-700">{area.name}</span>
                          <div className="flex gap-3">
                            <label className="flex items-center gap-2 cursor-pointer">
                              <input
                                type="checkbox"
                                className="w-4 h-4 text-teal-600 rounded focus:ring-teal-500"
                                onChange={() => togglePermission(area.id, "read")}
                              />
                              <Eye className="w-4 h-4 text-gray-400" />
                            </label>
                            <label className="flex items-center gap-2 cursor-pointer">
                              <input
                                type="checkbox"
                                className="w-4 h-4 text-teal-600 rounded focus:ring-teal-500"
                                onChange={() => togglePermission(area.id, "execute")}
                              />
                              <Play className="w-4 h-4 text-gray-400" />
                            </label>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Gerências */}
                <div>
                  <button
                    onClick={() => toggleSection("gerencias")}
                    className="w-full flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <UsersIcon className="w-5 h-5 text-gray-600" />
                      <span className="font-medium text-gray-900">Gerências</span>
                      <span className="text-xs text-gray-500">({mockHierarchy.gerencias.length})</span>
                    </div>
                    <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${
                      expandedSections.includes("gerencias") ? "rotate-180" : ""
                    }`} />
                  </button>
                  
                  {expandedSections.includes("gerencias") && (
                    <div className="mt-2 space-y-2 ml-4">
                      {mockHierarchy.gerencias.map((ger) => (
                        <div key={ger.id} className="flex items-center justify-between p-3 bg-white border border-gray-200 rounded-lg">
                          <span className="text-sm text-gray-700">{ger.name}</span>
                          <div className="flex gap-3">
                            <label className="flex items-center gap-2 cursor-pointer">
                              <input
                                type="checkbox"
                                className="w-4 h-4 text-teal-600 rounded focus:ring-teal-500"
                                onChange={() => togglePermission(ger.id, "read")}
                              />
                              <Eye className="w-4 h-4 text-gray-400" />
                            </label>
                            <label className="flex items-center gap-2 cursor-pointer">
                              <input
                                type="checkbox"
                                className="w-4 h-4 text-teal-600 rounded focus:ring-teal-500"
                                onChange={() => togglePermission(ger.id, "execute")}
                              />
                              <Play className="w-4 h-4 text-gray-400" />
                            </label>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Equipes */}
                <div>
                  <button
                    onClick={() => toggleSection("equipes")}
                    className="w-full flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <UsersIcon className="w-5 h-5 text-gray-600" />
                      <span className="font-medium text-gray-900">Equipes</span>
                      <span className="text-xs text-gray-500">({mockHierarchy.equipes.length})</span>
                    </div>
                    <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${
                      expandedSections.includes("equipes") ? "rotate-180" : ""
                    }`} />
                  </button>
                  
                  {expandedSections.includes("equipes") && (
                    <div className="mt-2 space-y-2 ml-4">
                      {mockHierarchy.equipes.map((eq) => (
                        <div key={eq.id} className="flex items-center justify-between p-3 bg-white border border-gray-200 rounded-lg">
                          <span className="text-sm text-gray-700">{eq.name}</span>
                          <div className="flex gap-3">
                            <label className="flex items-center gap-2 cursor-pointer">
                              <input
                                type="checkbox"
                                className="w-4 h-4 text-teal-600 rounded focus:ring-teal-500"
                                onChange={() => togglePermission(eq.id, "read")}
                              />
                              <Eye className="w-4 h-4 text-gray-400" />
                            </label>
                            <label className="flex items-center gap-2 cursor-pointer">
                              <input
                                type="checkbox"
                                className="w-4 h-4 text-teal-600 rounded focus:ring-teal-500"
                                onChange={() => togglePermission(eq.id, "execute")}
                              />
                              <Play className="w-4 h-4 text-gray-400" />
                            </label>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Pessoas */}
                <div>
                  <button
                    onClick={() => toggleSection("pessoas")}
                    className="w-full flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <UserIcon className="w-5 h-5 text-gray-600" />
                      <span className="font-medium text-gray-900">Pessoas</span>
                      <span className="text-xs text-gray-500">({mockHierarchy.pessoas.length})</span>
                    </div>
                    <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${
                      expandedSections.includes("pessoas") ? "rotate-180" : ""
                    }`} />
                  </button>
                  
                  {expandedSections.includes("pessoas") && (
                    <div className="mt-2 space-y-2 ml-4">
                      {mockHierarchy.pessoas.map((pessoa) => (
                        <div key={pessoa.id} className="flex items-center justify-between p-3 bg-white border border-gray-200 rounded-lg">
                          <div>
                            <p className="text-sm font-medium text-gray-900">{pessoa.name}</p>
                            <p className="text-xs text-gray-500">{pessoa.email}</p>
                          </div>
                          <div className="flex gap-3">
                            <label className="flex items-center gap-2 cursor-pointer">
                              <input
                                type="checkbox"
                                className="w-4 h-4 text-teal-600 rounded focus:ring-teal-500"
                                onChange={() => togglePermission(pessoa.id, "read")}
                              />
                              <Eye className="w-4 h-4 text-gray-400" />
                            </label>
                            <label className="flex items-center gap-2 cursor-pointer">
                              <input
                                type="checkbox"
                                className="w-4 h-4 text-teal-600 rounded focus:ring-teal-500"
                                onChange={() => togglePermission(pessoa.id, "execute")}
                              />
                              <Play className="w-4 h-4 text-gray-400" />
                            </label>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Save Button */}
                <div className="flex justify-end pt-4 border-t border-gray-200">
                  <PrimaryButton icon={<Check className="w-4 h-4" />}>
                    Salvar Permissões
                  </PrimaryButton>
                </div>
              </div>
            </Card>
          )}

          {/* Empty State */}
          {!selectedConnectionId && (
            <Card padding="lg">
              <div className="text-center py-12">
                <Building2 className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Selecione uma conexão
                </h3>
                <p className="text-sm text-gray-500">
                  Escolha uma conexão acima para gerenciar as permissões dos agentes
                </p>
              </div>
            </Card>
          )}
        </div>
      )}
    </PageLayout>
  );
}
