import { useState } from "react";
import { Plus, Search, MoreVertical, Bot, Calendar, User, Play, Edit, Trash2 } from "lucide-react";
import { PageLayout, PageHeader, Card } from "../components/khon/PageLayout";
import { PrimaryButton } from "../components/khon/PrimaryButton";

interface Agent {
  id: number;
  name: string;
  description: string;
  category: string;
  scope: string;
  author: string;
  updatedAt: string;
  tasksCount: number;
  usageCount: number;
}

// Mock data - agents organized by category
const agentsByCategory = {
  "Financeiro": [
    {
      id: 1,
      name: "Assistente de Análise Financeira",
      description: "Analisa relatórios financeiros, identifica tendências e gera insights estratégicos",
      category: "Financeiro",
      scope: "empresa",
      author: "Paulo Egidio",
      updatedAt: "há 2 dias",
      tasksCount: 5,
      usageCount: 234
    },
    {
      id: 2,
      name: "Gerador de Relatórios Contábeis",
      description: "Automatiza a criação de relatórios contábeis mensais e anuais",
      category: "Financeiro",
      scope: "equipe",
      author: "Gustavo Scarpim",
      updatedAt: "há 5 dias",
      tasksCount: 3,
      usageCount: 156
    }
  ],
  "Marketing": [
    {
      id: 3,
      name: "Criador de Conteúdo para Redes Sociais",
      description: "Gera posts otimizados para diferentes plataformas sociais",
      category: "Marketing",
      scope: "equipe",
      author: "Maria Silva",
      updatedAt: "há 1 dia",
      tasksCount: 8,
      usageCount: 445
    },
    {
      id: 4,
      name: "Analista de Campanhas",
      description: "Monitora e analisa performance de campanhas de marketing digital",
      category: "Marketing",
      scope: "empresa",
      author: "João Santos",
      updatedAt: "há 3 dias",
      tasksCount: 6,
      usageCount: 189
    }
  ],
  "RH": [
    {
      id: 5,
      name: "Assistente de Recrutamento",
      description: "Auxilia na triagem de currículos e agendamento de entrevistas",
      category: "RH",
      scope: "equipe",
      author: "Ana Paula",
      updatedAt: "há 1 semana",
      tasksCount: 4,
      usageCount: 98
    },
    {
      id: 6,
      name: "Onboarding Automatizado",
      description: "Gerencia o processo de integração de novos colaboradores",
      category: "RH",
      scope: "empresa",
      author: "Carlos Alberto",
      updatedAt: "há 4 dias",
      tasksCount: 7,
      usageCount: 67
    }
  ],
  "Vendas": [
    {
      id: 7,
      name: "Qualificador de Leads",
      description: "Analisa e qualifica leads automaticamente baseado em critérios definidos",
      category: "Vendas",
      scope: "empresa",
      author: "Roberto Lima",
      updatedAt: "há 2 dias",
      tasksCount: 5,
      usageCount: 312
    }
  ],
  "TI": [
    {
      id: 8,
      name: "Assistente de Suporte Técnico",
      description: "Responde tickets de suporte técnico de primeiro nível",
      category: "TI",
      scope: "empresa",
      author: "Felipe Souza",
      updatedAt: "há 6 horas",
      tasksCount: 9,
      usageCount: 521
    }
  ]
};

interface MyAgentsPageProps {
  onNavigateToCreate?: () => void;
}

export function MyAgentsPage({ onNavigateToCreate }: MyAgentsPageProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  // Flatten all agents for filtering
  const allAgents = Object.values(agentsByCategory).flat();
  
  // Filter agents
  const filteredAgents = allAgents.filter(agent => {
    const matchesSearch = agent.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         agent.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || agent.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Group filtered agents by category
  const groupedAgents = filteredAgents.reduce((acc, agent) => {
    if (!acc[agent.category]) {
      acc[agent.category] = [];
    }
    acc[agent.category].push(agent);
    return acc;
  }, {} as Record<string, Agent[]>);

  const categories = ["all", ...Object.keys(agentsByCategory)];
  const totalAgents = allAgents.length;

  const handleDeleteAgent = (agentId: number, e: React.MouseEvent) => {
    e.stopPropagation();
    // Handle delete
    console.log("Delete agent:", agentId);
  };

  const handleEditAgent = (agentId: number, e: React.MouseEvent) => {
    e.stopPropagation();
    // Handle edit
    console.log("Edit agent:", agentId);
  };

  const handleRunAgent = (agentId: number) => {
    // Handle run agent
    console.log("Run agent:", agentId);
  };

  return (
    <PageLayout maxWidth="xl">
      <PageHeader
        title="Meus Agentes"
        subtitle={`${totalAgents} agentes configurados na empresa`}
        actions={
          <PrimaryButton
            icon={<Plus className="w-4 h-4" />}
            size="md"
            onClick={onNavigateToCreate}
          >
            Criar Novo Agente
          </PrimaryButton>
        }
      />

      {/* Info Banner */}
      <div className="mb-6 bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 rounded-xl p-6">
        <div className="flex gap-4">
          <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center flex-shrink-0">
            <Bot className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              O que são Agentes de IA?
            </h3>
            <p className="text-sm text-gray-700 mb-4">
              Agentes são assistentes de IA especializados que executam tarefas específicas de forma autônoma.
              Cada agente pode ter múltiplas tarefas configuradas, conectores externos e acesso a bases de conhecimento.
            </p>
            
            {/* Quick Stats */}
            <div className="flex gap-6 mt-4">
              <div className="bg-white/80 rounded-lg px-4 py-2">
                <p className="text-xs text-gray-600">Total de Agentes</p>
                <p className="text-lg font-bold text-gray-900">{totalAgents}</p>
              </div>
              <div className="bg-white/80 rounded-lg px-4 py-2">
                <p className="text-xs text-gray-600">Categorias</p>
                <p className="text-lg font-bold text-gray-900">{Object.keys(agentsByCategory).length}</p>
              </div>
              <div className="bg-white/80 rounded-lg px-4 py-2">
                <p className="text-xs text-gray-600">Execuções Hoje</p>
                <p className="text-lg font-bold text-gray-900">1,247</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="mb-6 flex gap-4">
        {/* Search Bar */}
        <div className="flex-1 max-w-md">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Pesquisar agentes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
            />
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex gap-2 flex-wrap">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                selectedCategory === category
                  ? 'bg-teal-500 text-white'
                  : 'bg-white text-gray-700 border border-gray-200 hover:border-teal-300'
              }`}
            >
              {category === "all" ? "Todas" : category}
            </button>
          ))}
        </div>
      </div>

      {/* Agents by Category */}
      {Object.keys(groupedAgents).length > 0 ? (
        <div className="space-y-8">
          {Object.entries(groupedAgents).map(([category, agents]) => (
            <div key={category}>
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-4">
                <h3 className="text-lg font-semibold text-gray-900">{category}</h3>
                <span className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs font-medium rounded">
                  {agents.length} agentes
                </span>
              </div>

              {/* Agents Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {agents.map((agent) => (
                  <Card key={agent.id} padding="none" hover>
                    <div className="p-5 space-y-4">
                      {/* Header */}
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-2">
                            <span className={`px-2 py-0.5 text-xs font-semibold rounded ${
                              agent.scope === 'empresa' 
                                ? 'bg-purple-100 text-purple-700'
                                : agent.scope === 'equipe'
                                ? 'bg-blue-100 text-blue-700'
                                : 'bg-gray-100 text-gray-700'
                            }`}>
                              {agent.scope.toUpperCase()}
                            </span>
                          </div>
                          <h3 className="font-semibold text-gray-900 text-base mb-1 line-clamp-1">
                            {agent.name}
                          </h3>
                          <p className="text-sm text-gray-600 line-clamp-2">
                            {agent.description}
                          </p>
                        </div>
                        <div className="relative group">
                          <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                            <MoreVertical className="w-4 h-4" />
                          </button>
                          {/* Dropdown Menu */}
                          <div className="absolute right-0 top-full mt-1 w-40 bg-white border border-gray-200 rounded-lg shadow-lg py-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-10">
                            <button
                              onClick={(e) => handleEditAgent(agent.id, e)}
                              className="w-full px-3 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2"
                            >
                              <Edit className="w-3.5 h-3.5" />
                              Editar
                            </button>
                            <button
                              onClick={(e) => handleDeleteAgent(agent.id, e)}
                              className="w-full px-3 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              Excluir
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Stats */}
                      <div className="flex gap-4 text-xs text-gray-500 pt-3 border-t border-gray-100">
                        <div className="flex items-center gap-1">
                          <Bot className="w-3.5 h-3.5" />
                          <span>{agent.tasksCount} tarefas</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Play className="w-3.5 h-3.5" />
                          <span>{agent.usageCount} usos</span>
                        </div>
                      </div>

                      {/* Metadata */}
                      <div className="space-y-2 pt-2 border-t border-gray-100">
                        <div className="flex items-center gap-2 text-xs text-gray-500">
                          <User className="w-3.5 h-3.5" />
                          <span>Por {agent.author}</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-gray-500">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>Atualizado {agent.updatedAt}</span>
                        </div>
                      </div>

                      {/* Action Button */}
                      <button
                        onClick={() => handleRunAgent(agent.id)}
                        className="w-full py-2 text-sm font-medium text-teal-600 bg-teal-50 rounded-lg hover:bg-teal-100 transition-colors flex items-center justify-center gap-2"
                      >
                        <Play className="w-4 h-4" />
                        Executar Agente
                      </button>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <Card padding="lg">
          <div className="text-center py-12">
            <Bot className="w-12 h-12 mx-auto mb-4 text-gray-300" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Nenhum agente encontrado
            </h3>
            <p className="text-sm text-gray-500 mb-6">
              {searchQuery
                ? "Tente ajustar sua busca ou filtros"
                : "Comece criando seu primeiro agente de IA"}
            </p>
            {!searchQuery && (
              <PrimaryButton
                icon={<Plus className="w-4 h-4" />}
                onClick={onNavigateToCreate}
              >
                Criar Primeiro Agente
              </PrimaryButton>
            )}
          </div>
        </Card>
      )}
    </PageLayout>
  );
}
