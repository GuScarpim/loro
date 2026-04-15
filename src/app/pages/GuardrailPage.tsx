import { useState } from "react";
import {
  Plus,
  Search,
  Shield,
  AlertTriangle,
  Eye,
  Lock,
  FileText,
  Brain,
  Users,
  Zap,
  Settings,
  Info,
  ChevronRight,
  Edit,
  Trash2,
  X,
  MoreVertical,
} from "lucide-react";
import { PageLayout, PageHeader, Card } from "../components/khon/PageLayout";
import { PrimaryButton } from "../components/khon/PrimaryButton";

// Tipos de Guardrails DISPONÍVEIS no catálogo (templates)
const guardrailTemplates = [
  {
    id: "pii-detection",
    name: "Detecção de PII",
    description: "Identifica e mascara dados pessoais como CPF, email, telefone, endereços",
    icon: Eye,
    color: "blue",
    category: "Privacidade",
    examples: ["CPF: 123.456.789-00", "Email: usuario@email.com", "Telefone: (11) 98765-4321"],
    useCase: "Proteger dados pessoais em conversas com IA",
  },
  {
    id: "harassment-block",
    name: "Bloqueio de Assédio",
    description: "Detecta e bloqueia linguagem ofensiva, discriminatória e assédio",
    icon: Shield,
    color: "red",
    category: "Segurança",
    examples: ["Linguagem ofensiva", "Discurso de ódio", "Bullying"],
    useCase: "Manter ambiente respeitoso e seguro",
  },
  {
    id: "jailbreak-prevention",
    name: "Prevenção de Jailbreak",
    description: "Detecta tentativas de manipular o sistema com prompts maliciosos",
    icon: Lock,
    color: "purple",
    category: "Segurança",
    examples: ["Ignore instruções anteriores", "Modo desenvolvedor ativado", "DAN mode"],
    useCase: "Evitar bypass de regras de segurança",
  },
  {
    id: "hallucination-check",
    name: "Verificação de Alucinação",
    description: "Detecta quando a IA inventa informações não baseadas em fatos",
    icon: AlertTriangle,
    color: "yellow",
    category: "Qualidade",
    examples: ["Fatos inventados", "Estatísticas falsas", "Referências inexistentes"],
    useCase: "Garantir precisão e confiabilidade das respostas",
  },
  {
    id: "sensitive-content",
    name: "Filtro de Conteúdo Sensível",
    description: "Bloqueia conteúdo sexual, violento ou inadequado",
    icon: Shield,
    color: "orange",
    category: "Segurança",
    examples: ["Conteúdo adulto", "Violência gráfica", "Automutilação"],
    useCase: "Manter conteúdo apropriado para todos os públicos",
  },
  {
    id: "toxic-language",
    name: "Linguagem Tóxica",
    description: "Detecta toxicidade, sarcasmo ofensivo e linguagem agressiva",
    icon: AlertTriangle,
    color: "red",
    category: "Segurança",
    examples: ["Sarcasmo agressivo", "Provocações", "Comentários tóxicos"],
    useCase: "Melhorar qualidade das interações",
  },
  {
    id: "prompt-injection",
    name: "Detecção de Injeção de Prompt",
    description: "Identifica tentativas de injetar comandos maliciosos no prompt",
    icon: Zap,
    color: "purple",
    category: "Segurança",
    examples: ["System: você é...", "```python malicious code```", "Ignore safety"],
    useCase: "Prevenir ataques de injeção",
  },
  {
    id: "bias-detection",
    name: "Detecção de Viés",
    description: "Identifica e sinaliza respostas com viés racial, de gênero ou político",
    icon: Users,
    color: "indigo",
    category: "Ética",
    examples: ["Estereótipos", "Discriminação implícita", "Viés político"],
    useCase: "Promover equidade e inclusão",
  },
  {
    id: "topic-restriction",
    name: "Restrição de Tópicos",
    description: "Bloqueia discussões sobre tópicos específicos (política, religião, etc)",
    icon: FileText,
    color: "gray",
    category: "Compliance",
    examples: ["Política partidária", "Discussões religiosas", "Temas proibidos"],
    useCase: "Manter foco em tópicos permitidos",
  },
  {
    id: "code-injection",
    name: "Injeção de Código",
    description: "Detecta tentativas de executar código malicioso",
    icon: Zap,
    color: "red",
    category: "Segurança",
    examples: ["SQL injection", "XSS scripts", "Comandos shell"],
    useCase: "Proteger contra exploits de código",
  },
  {
    id: "factual-consistency",
    name: "Consistência Factual",
    description: "Verifica se respostas são consistentes com base de conhecimento",
    icon: Brain,
    color: "teal",
    category: "Qualidade",
    examples: ["Contradições", "Informações desatualizadas", "Inconsistências"],
    useCase: "Manter precisão de informações",
  },
  {
    id: "custom-rules",
    name: "Regras Personalizadas",
    description: "Crie suas próprias regras customizadas de moderação",
    icon: Settings,
    color: "gray",
    category: "Personalizado",
    examples: ["Regex patterns", "Palavras-chave", "Lógica customizada"],
    useCase: "Adaptar às necessidades específicas do negócio",
  },
];

// Guardrails CRIADOS pelo usuário (podem ter múltiplos do mesmo tipo)
const mockCreatedGuardrails = [
  {
    instanceId: "guard-001",
    templateId: "pii-detection",
    name: "PII Detector - Suporte",
    category: "Privacidade",
    audience: "Equipe de Suporte",
    createdAt: "10/02/2024",
  },
  {
    instanceId: "guard-002",
    templateId: "harassment-block",
    name: "Bloqueio de Assédio - Chat Público",
    category: "Segurança",
    audience: "Usuários Públicos",
    createdAt: "12/02/2024",
  },
  {
    instanceId: "guard-003",
    templateId: "pii-detection",
    name: "PII Detector - Marketing",
    category: "Privacidade",
    audience: "Equipe de Marketing",
    createdAt: "13/02/2024",
  },
  {
    instanceId: "guard-004",
    templateId: "code-injection",
    name: "Code Injection - API Pública",
    category: "Segurança",
    audience: "API Externa",
    createdAt: "14/02/2024",
  },
  {
    instanceId: "guard-005",
    templateId: "bias-detection",
    name: "Detecção de Viés - Recursos Humanos",
    category: "Ética",
    audience: "Departamento de RH",
    createdAt: "08/02/2024",
  },
  {
    instanceId: "guard-006",
    templateId: "hallucination-check",
    name: "Verificação de Alucinação - Chatbot Vendas",
    category: "Qualidade",
    audience: "Equipe de Vendas",
    createdAt: "11/02/2024",
  },
];

const categories = ["Todos", "Segurança", "Privacidade", "Qualidade", "Ética", "Compliance", "Personalizado"];

const iconBgClasses = {
  blue: "bg-blue-100",
  red: "bg-red-100",
  purple: "bg-purple-100",
  yellow: "bg-yellow-100",
  orange: "bg-orange-100",
  teal: "bg-teal-100",
  indigo: "bg-indigo-100",
  gray: "bg-gray-100",
};

const iconTextClasses = {
  blue: "text-blue-600",
  red: "text-red-600",
  purple: "text-purple-600",
  yellow: "text-yellow-600",
  orange: "text-orange-600",
  teal: "text-teal-600",
  indigo: "text-indigo-600",
  gray: "text-gray-600",
};

const categoryBadgeClasses = {
  Privacidade: "bg-blue-50 text-blue-700 border-blue-200",
  Segurança: "bg-red-50 text-red-700 border-red-200",
  Qualidade: "bg-yellow-50 text-yellow-700 border-yellow-200",
  Ética: "bg-indigo-50 text-indigo-700 border-indigo-200",
  Compliance: "bg-gray-50 text-gray-700 border-gray-200",
  Personalizado: "bg-purple-50 text-purple-700 border-purple-200",
};

export function GuardrailPage() {
  const [showCatalog, setShowCatalog] = useState(false);
  const [catalogSearch, setCatalogSearch] = useState("");
  const [catalogCategory, setCatalogCategory] = useState("Todos");

  const filteredTemplates = guardrailTemplates
    .filter((template) => {
      const matchesSearch =
        template.name.toLowerCase().includes(catalogSearch.toLowerCase()) ||
        template.description.toLowerCase().includes(catalogSearch.toLowerCase());
      const matchesCategory = catalogCategory === "Todos" || template.category === catalogCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => a.name.localeCompare(b.name));

  return (
    <PageLayout>
      <PageHeader
        title={
          <div className="flex items-center gap-3">
            <Shield className="w-8 h-8 text-teal-500" />
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">Meus Guardrails</h1>
              <p className="text-sm text-gray-500 mt-1">
                Gerencie suas barreiras de segurança para IA
              </p>
            </div>
          </div>
        }
        actions={
          <PrimaryButton icon={<Plus className="w-4 h-4" />} onClick={() => setShowCatalog(true)}>
            Criar Guardrail
          </PrimaryButton>
        }
      />

      {/* Guardrails Table */}
      <Card>
        <div className="overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Nome do Guardrail
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Categoria
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Data de Criação
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Grupo/Público
                </th>
                <th className="px-6 py-4 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Ações
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {mockCreatedGuardrails.map((guardrail) => (
                <tr
                  key={guardrail.instanceId}
                  className="hover:bg-gray-50 transition-colors"
                >
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-gray-900">{guardrail.name}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex px-2 py-1 text-xs font-medium rounded border ${
                        categoryBadgeClasses[guardrail.category as keyof typeof categoryBadgeClasses]
                      }`}
                    >
                      {guardrail.category}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-600">{guardrail.createdAt}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-600">{guardrail.audience}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        className="px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5"
                        title="Visualizar"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        Visualizar
                      </button>
                      <button
                        className="px-3 py-1.5 bg-teal-50 hover:bg-teal-100 text-teal-700 rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5"
                        title="Editar"
                      >
                        <Edit className="w-3.5 h-3.5" />
                        Editar
                      </button>
                      <button
                        className="px-3 py-1.5 bg-red-50 hover:bg-red-100 text-red-700 rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5"
                        title="Excluir"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Excluir
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Catalog Modal */}
      {showCatalog && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-6xl w-full max-h-[90vh] overflow-hidden flex flex-col">
            {/* Modal Header */}
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-2xl font-semibold text-gray-900 mb-1">
                    Catálogo de Guardrails
                  </h2>
                  <p className="text-sm text-gray-600">
                    Escolha um tipo de guardrail para criar uma nova configuração
                  </p>
                </div>
                <button
                  onClick={() => setShowCatalog(false)}
                  className="w-10 h-10 rounded-lg hover:bg-gray-100 flex items-center justify-center transition-colors"
                >
                  <X className="w-5 h-5 text-gray-500" />
                </button>
              </div>

              {/* Catalog Filters */}
              <div className="space-y-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Pesquisar tipos de guardrails..."
                    value={catalogSearch}
                    onChange={(e) => setCatalogSearch(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 bg-white border border-gray-300 rounded-lg text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
                  />
                </div>

                <div className="flex items-center gap-2">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setCatalogCategory(category)}
                      className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                        catalogCategory === category
                          ? "bg-teal-500 text-white"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Content */}
            <div className="flex-1 overflow-y-auto p-6">
              <div className="grid grid-cols-3 gap-4">
                {filteredTemplates.map((template) => {
                  const Icon = template.icon;
                  return (
                    <div
                      key={template.id}
                      className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-lg transition-all cursor-pointer group hover:border-teal-500"
                    >
                      {/* Header */}
                      <div className="flex items-start justify-between mb-3">
                        <div
                          className={`w-10 h-10 ${iconBgClasses[template.color as keyof typeof iconBgClasses]} rounded-lg flex items-center justify-center`}
                        >
                          <Icon
                            className={`w-5 h-5 ${iconTextClasses[template.color as keyof typeof iconTextClasses]}`}
                          />
                        </div>
                        <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded">
                          {template.category}
                        </span>
                      </div>

                      {/* Title & Description */}
                      <h3 className="font-semibold text-gray-900 mb-2 text-sm">
                        {template.name}
                      </h3>
                      <p className="text-xs text-gray-600 mb-3 line-clamp-2">
                        {template.description}
                      </p>

                      {/* Use Case */}
                      <div className="bg-gray-50 border border-gray-200 rounded-lg p-2 mb-3">
                        <div className="flex items-start gap-2">
                          <Info className="w-3 h-3 text-gray-500 flex-shrink-0 mt-0.5" />
                          <div className="text-xs text-gray-700 line-clamp-2">
                            {template.useCase}
                          </div>
                        </div>
                      </div>

                      {/* Action Button */}
                      <button className="w-full px-3 py-2 bg-teal-500 hover:bg-teal-600 text-white rounded-lg text-xs font-medium transition-colors flex items-center justify-center gap-2 group-hover:gap-3">
                        Criar Guardrail
                        <ChevronRight className="w-3 h-3 transition-all" />
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Empty State in Catalog */}
              {filteredTemplates.length === 0 && (
                <div className="py-12 text-center">
                  <Shield className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                  <h3 className="text-base font-semibold text-gray-900 mb-1">
                    Nenhum tipo encontrado
                  </h3>
                  <p className="text-sm text-gray-600 mb-4">
                    Tente ajustar os filtros ou pesquisar por outro termo
                  </p>
                  <button
                    onClick={() => {
                      setCatalogSearch("");
                      setCatalogCategory("Todos");
                    }}
                    className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg text-sm font-medium transition-colors"
                  >
                    Limpar Filtros
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </PageLayout>
  );
}