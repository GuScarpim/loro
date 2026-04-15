import { useState } from "react";
import { PageLayout, PageHeader, Card } from "../components/khon/PageLayout";
import {
  Bot,
  Mail,
  FileText,
  BarChart,
  Users,
  DollarSign,
  ShoppingCart,
  Code,
  Search,
  Edit,
  Database,
  X,
  Plus,
  Check,
  AlertCircle,
} from "lucide-react";

interface Assistant {
  id: string;
  name: string;
  department: string;
  icon: React.ReactNode;
  color: string;
  inputTask: string;
  outputTask: string;
  prompt: string;
  knowledge: string[];
}

interface EditModalProps {
  assistant: Assistant | null;
  onClose: () => void;
  onSave: (assistant: Assistant) => void;
}

const assistantsData: Assistant[] = [
  // COMERCIAL
  {
    id: "sales-proposal",
    name: "Gerador de Propostas Comerciais",
    department: "Comercial",
    icon: <ShoppingCart className="w-5 h-5" />,
    color: "blue",
    inputTask: "Informações do cliente, produto/serviço, valor, prazo",
    outputTask: "Proposta comercial formatada e profissional",
    prompt: "Você é um assistente especializado em criar propostas comerciais. Com base nas informações fornecidas sobre o cliente, produto/serviço, valores e prazos, gere uma proposta comercial profissional, clara e persuasiva.",
    knowledge: ["Catálogo de Produtos", "Política de Preços", "Templates Comerciais"],
  },
  {
    id: "email-followup",
    name: "Assistente de Follow-up",
    department: "Comercial",
    icon: <Mail className="w-5 h-5" />,
    color: "blue",
    inputTask: "Histórico de interação com cliente, objetivo do contato",
    outputTask: "E-mail de follow-up personalizado",
    prompt: "Você é um assistente de vendas especializado em follow-up. Com base no histórico de interação e objetivo, crie um e-mail de follow-up profissional, cordial e que incentive a resposta do cliente.",
    knowledge: ["Base de Clientes", "Histórico de Vendas"],
  },
  // MARKETING
  {
    id: "campaign-copy",
    name: "Criador de Copy para Campanhas",
    department: "Marketing",
    icon: <FileText className="w-5 h-5" />,
    color: "purple",
    inputTask: "Objetivo da campanha, público-alvo, canal (email/social/ads)",
    outputTask: "Textos persuasivos e criativos para a campanha",
    prompt: "Você é um copywriter especializado. Com base no objetivo, público e canal, crie textos persuasivos, criativos e alinhados à identidade da marca.",
    knowledge: ["Guia de Tom de Voz", "Campanhas Anteriores", "Público-alvo"],
  },
  {
    id: "social-content",
    name: "Gerador de Conteúdo para Redes Sociais",
    department: "Marketing",
    icon: <Users className="w-5 h-5" />,
    color: "purple",
    inputTask: "Tema, rede social (LinkedIn/Instagram/Twitter), tom desejado",
    outputTask: "Posts otimizados para cada rede social",
    prompt: "Você é um especialista em mídias sociais. Crie posts otimizados para a rede social especificada, considerando o tema e tom desejado. Inclua sugestões de hashtags quando apropriado.",
    knowledge: ["Calendário Editorial", "Hashtags Estratégicas"],
  },
  // FINANCEIRO
  {
    id: "financial-report",
    name: "Analisador de Relatórios Financeiros",
    department: "Financeiro",
    icon: <BarChart className="w-5 h-5" />,
    color: "green",
    inputTask: "Dados financeiros (receitas, despesas, lucro)",
    outputTask: "Análise executiva e insights financeiros",
    prompt: "Você é um analista financeiro. Com base nos dados fornecidos, gere uma análise executiva clara, destacando principais métricas, tendências e insights acionáveis.",
    knowledge: ["Políticas Financeiras", "Benchmarks do Setor"],
  },
  {
    id: "budget-assistant",
    name: "Assistente de Orçamento",
    department: "Financeiro",
    icon: <DollarSign className="w-5 h-5" />,
    color: "green",
    inputTask: "Projeto, centro de custo, período, recursos necessários",
    outputTask: "Proposta de orçamento detalhada",
    prompt: "Você é um especialista em orçamentos corporativos. Com base nas informações do projeto, crie uma proposta de orçamento detalhada, incluindo categorias de gastos e justificativas.",
    knowledge: ["Histórico de Orçamentos", "Centro de Custos"],
  },
  // RECURSOS HUMANOS
  {
    id: "job-description",
    name: "Criador de Descrição de Vagas",
    department: "Recursos Humanos",
    icon: <Users className="w-5 h-5" />,
    color: "orange",
    inputTask: "Cargo, área, responsabilidades, requisitos",
    outputTask: "Descrição de vaga profissional e atrativa",
    prompt: "Você é um especialista em recrutamento. Com base nas informações fornecidas, crie uma descrição de vaga clara, atrativa e alinhada às melhores práticas de RH.",
    knowledge: ["Políticas de RH", "Estrutura Organizacional"],
  },
  {
    id: "onboarding-guide",
    name: "Gerador de Guia de Onboarding",
    department: "Recursos Humanos",
    icon: <FileText className="w-5 h-5" />,
    color: "orange",
    inputTask: "Cargo, área, primeira semana de atividades",
    outputTask: "Guia de onboarding personalizado",
    prompt: "Você é um especialista em integração de colaboradores. Crie um guia de onboarding completo para os primeiros dias do colaborador, incluindo tarefas, contatos e recursos importantes.",
    knowledge: ["Processo de Onboarding", "Benefícios Corporativos"],
  },
  // TECNOLOGIA
  {
    id: "code-documenter",
    name: "Documentador de Código",
    department: "Tecnologia",
    icon: <Code className="w-5 h-5" />,
    color: "red",
    inputTask: "Código-fonte, linguagem, contexto do projeto",
    outputTask: "Documentação técnica clara e estruturada",
    prompt: "Você é um especialista em documentação técnica. Analise o código fornecido e gere documentação clara, incluindo descrição de funcionalidades, parâmetros e exemplos de uso.",
    knowledge: ["Padrões de Código", "Arquitetura de Sistemas"],
  },
  {
    id: "tech-support",
    name: "Assistente de Suporte Técnico",
    department: "Tecnologia",
    icon: <AlertCircle className="w-5 h-5" />,
    color: "red",
    inputTask: "Descrição do problema, sistema afetado",
    outputTask: "Diagnóstico inicial e passos de resolução",
    prompt: "Você é um especialista em suporte técnico. Com base na descrição do problema, forneça um diagnóstico inicial e passos claros para resolução, adequados ao nível técnico do usuário.",
    knowledge: ["Base de Conhecimento TI", "Troubleshooting Guides"],
  },
  // ATENDIMENTO AO CLIENTE
  {
    id: "customer-response",
    name: "Assistente de Resposta ao Cliente",
    department: "Atendimento ao Cliente",
    icon: <Mail className="w-5 h-5" />,
    color: "teal",
    inputTask: "Solicitação/reclamação do cliente, histórico",
    outputTask: "Resposta empática e solucionadora",
    prompt: "Você é um especialista em atendimento ao cliente. Com base na solicitação e histórico, crie uma resposta empática, profissional e focada na solução do problema.",
    knowledge: ["Políticas de Atendimento", "FAQ", "Base de Clientes"],
  },
  {
    id: "faq-generator",
    name: "Gerador de FAQ",
    department: "Atendimento ao Cliente",
    icon: <FileText className="w-5 h-5" />,
    color: "teal",
    inputTask: "Produto/serviço, dúvidas frequentes identificadas",
    outputTask: "FAQ estruturado e abrangente",
    prompt: "Você é um especialista em documentação de suporte. Com base no produto/serviço e dúvidas identificadas, crie um FAQ claro, organizado e completo.",
    knowledge: ["Histórico de Atendimentos", "Documentação de Produtos"],
  },
];

function EditModal({ assistant, onClose, onSave }: EditModalProps) {
  const [editedAssistant, setEditedAssistant] = useState<Assistant | null>(assistant);
  const [newKnowledge, setNewKnowledge] = useState("");

  if (!assistant || !editedAssistant) return null;

  const handleAddKnowledge = () => {
    if (newKnowledge.trim()) {
      setEditedAssistant({
        ...editedAssistant,
        knowledge: [...editedAssistant.knowledge, newKnowledge.trim()],
      });
      setNewKnowledge("");
    }
  };

  const handleRemoveKnowledge = (index: number) => {
    setEditedAssistant({
      ...editedAssistant,
      knowledge: editedAssistant.knowledge.filter((_, i) => i !== index),
    });
  };

  const handleSave = () => {
    onSave(editedAssistant);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900">
            Editar Assistente: {assistant.name}
          </h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Informações Básicas (Read-only) */}
          <div className="p-4 bg-gray-50 rounded-lg space-y-3">
            <div>
              <p className="text-xs font-medium text-gray-600 uppercase mb-1">
                Departamento
              </p>
              <p className="text-sm text-gray-900">{assistant.department}</p>
            </div>
            <div>
              <p className="text-xs font-medium text-gray-600 uppercase mb-1">
                Tarefa de Entrada
              </p>
              <p className="text-sm text-gray-900">{assistant.inputTask}</p>
            </div>
            <div>
              <p className="text-xs font-medium text-gray-600 uppercase mb-1">
                Saída Esperada
              </p>
              <p className="text-sm text-gray-900">{assistant.outputTask}</p>
            </div>
          </div>

          {/* Prompt (Editável) */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Prompt do Assistente
              <span className="text-xs text-gray-500 ml-2">(Editável)</span>
            </label>
            <textarea
              value={editedAssistant.prompt}
              onChange={(e) =>
                setEditedAssistant({ ...editedAssistant, prompt: e.target.value })
              }
              rows={6}
              className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 resize-none"
            />
          </div>

          {/* Bases de Conhecimento (Editável) */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Bases de Conhecimento Conectadas
              <span className="text-xs text-gray-500 ml-2">(Editável)</span>
            </label>
            
            {/* Lista de conhecimentos */}
            <div className="space-y-2 mb-3">
              {editedAssistant.knowledge.map((kb, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                >
                  <div className="flex items-center gap-2">
                    <Database className="w-4 h-4 text-teal-600" />
                    <span className="text-sm text-gray-900">{kb}</span>
                  </div>
                  <button
                    onClick={() => handleRemoveKnowledge(index)}
                    className="text-red-600 hover:text-red-700 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            {/* Adicionar nova base */}
            <div className="flex gap-2">
              <input
                type="text"
                value={newKnowledge}
                onChange={(e) => setNewKnowledge(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleAddKnowledge()}
                placeholder="Nome da base de conhecimento..."
                className="flex-1 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
              />
              <button
                onClick={handleAddKnowledge}
                className="px-4 py-2 bg-teal-500 text-white rounded-lg text-sm font-medium hover:bg-teal-600 transition-colors flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Adicionar
              </button>
            </div>
          </div>
        </div>

        <div className="sticky bottom-0 bg-gray-50 border-t border-gray-200 p-6 flex items-center justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
          >
            Cancelar
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-teal-500 text-white rounded-lg text-sm font-medium hover:bg-teal-600 transition-colors flex items-center gap-2"
          >
            <Check className="w-4 h-4" />
            Salvar Alterações
          </button>
        </div>
      </div>
    </div>
  );
}

export function AIAssistantsPage() {
  const [assistants, setAssistants] = useState<Assistant[]>(assistantsData);
  const [selectedAssistant, setSelectedAssistant] = useState<Assistant | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState("all");

  const departments = [
    "all",
    ...Array.from(new Set(assistants.map((a) => a.department))),
  ];

  const filteredAssistants = assistants.filter((assistant) => {
    const matchesSearch =
      assistant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      assistant.department.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesDepartment =
      selectedDepartment === "all" || assistant.department === selectedDepartment;
    return matchesSearch && matchesDepartment;
  });

  const groupedAssistants = filteredAssistants.reduce((acc, assistant) => {
    if (!acc[assistant.department]) {
      acc[assistant.department] = [];
    }
    acc[assistant.department].push(assistant);
    return acc;
  }, {} as Record<string, Assistant[]>);

  const handleSaveAssistant = (updatedAssistant: Assistant) => {
    setAssistants(
      assistants.map((a) =>
        a.id === updatedAssistant.id ? updatedAssistant : a
      )
    );
  };

  return (
    <PageLayout maxWidth="full">
      {/* Header */}
      <div className="mb-8">
        <PageHeader
          title="Biblioteca de Assistentes de IA"
          subtitle="Acesse assistentes pré-construídos organizados por diretoria. Personalize prompts e conecte bases de conhecimento."
        />
      </div>

      {/* Filters */}
      <div className="mb-6 flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar assistentes..."
              className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
            />
          </div>
        </div>
        <select
          value={selectedDepartment}
          onChange={(e) => setSelectedDepartment(e.target.value)}
          className="px-4 py-3 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 min-w-[200px]"
        >
          <option value="all">Todos os Departamentos</option>
          {departments.slice(1).map((dept) => (
            <option key={dept} value={dept}>
              {dept}
            </option>
          ))}
        </select>
      </div>

      {/* Assistants by Department */}
      <div className="space-y-8">
        {Object.entries(groupedAssistants).map(([department, deptAssistants]) => (
          <div key={department}>
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              {department}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {deptAssistants.map((assistant) => (
                <Card key={assistant.id} padding="none">
                  <div className="p-5">
                    <div className="flex items-start justify-between mb-4">
                      <div
                        className={`w-12 h-12 bg-${assistant.color}-100 rounded-lg flex items-center justify-center flex-shrink-0`}
                      >
                        <div className={`text-${assistant.color}-600`}>
                          {assistant.icon}
                        </div>
                      </div>
                      <button
                        onClick={() => setSelectedAssistant(assistant)}
                        className="px-3 py-1.5 bg-white border border-gray-300 text-gray-700 rounded-lg text-xs font-medium hover:bg-gray-50 transition-colors flex items-center gap-1.5"
                      >
                        <Edit className="w-3.5 h-3.5" />
                        Editar
                      </button>
                    </div>

                    <h3 className="text-base font-semibold text-gray-900 mb-2">
                      {assistant.name}
                    </h3>

                    <div className="space-y-3 mb-4">
                      <div>
                        <p className="text-xs font-medium text-gray-600 uppercase mb-1">
                          Entrada
                        </p>
                        <p className="text-sm text-gray-700 line-clamp-2">
                          {assistant.inputTask}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs font-medium text-gray-600 uppercase mb-1">
                          Saída
                        </p>
                        <p className="text-sm text-gray-700 line-clamp-2">
                          {assistant.outputTask}
                        </p>
                      </div>
                    </div>

                    {/* Knowledge Bases */}
                    <div>
                      <p className="text-xs font-medium text-gray-600 uppercase mb-2">
                        Conhecimento Conectado
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {assistant.knowledge.slice(0, 3).map((kb, index) => (
                          <span
                            key={index}
                            className="px-2 py-1 bg-teal-50 text-teal-700 rounded text-xs font-medium"
                          >
                            {kb}
                          </span>
                        ))}
                        {assistant.knowledge.length > 3 && (
                          <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs font-medium">
                            +{assistant.knowledge.length - 3}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredAssistants.length === 0 && (
        <Card>
          <div className="p-12 text-center">
            <Bot className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Nenhum assistente encontrado
            </h3>
            <p className="text-sm text-gray-600">
              Tente ajustar seus filtros de busca
            </p>
          </div>
        </Card>
      )}

      {/* Edit Modal */}
      {selectedAssistant && (
        <EditModal
          assistant={selectedAssistant}
          onClose={() => setSelectedAssistant(null)}
          onSave={handleSaveAssistant}
        />
      )}
    </PageLayout>
  );
}
