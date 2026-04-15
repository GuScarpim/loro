import { useState } from "react";
import { Plus, Search, Edit, Share2, Lock, Info, FileText, Download, Copy, FileDown } from "lucide-react";
import { PageLayout, PageHeader, Card } from "../components/khon/PageLayout";
import { PrimaryButton } from "../components/khon/PrimaryButton";
import { PromptModal } from "../components/khon/PromptModal";

const myPrompts = [
  {
    id: 1,
    name: "User Storys",
    description: "Cria user storys detalhadas",
    content: "Crie user storys detalhadas para a funcionalidade {{funcionalidade}}, incluindo critérios de aceitação...",
    author: "Você",
    isShared: false,
    updatedAt: "2d",
  },
  {
    id: 2,
    name: "Análise de Dados",
    description: "Analisa dados e gera insights",
    content: "Analise os dados de {{dataset}} e forneça insights acionáveis sobre...",
    author: "Você",
    isShared: true,
    updatedAt: "5d",
  },
];

const companyPrompts = [
  {
    id: 3,
    name: "Email Marketing",
    description: "Template para campanhas de email",
    content: "Crie um email marketing para {{produto}} focando em {{publico_alvo}}...",
    author: "Gustavo Scarpim",
    isShared: true,
    updatedAt: "1 sem",
  },
  {
    id: 4,
    name: "Relatório Executivo",
    description: "Gera relatórios executivos",
    content: "Gere um relatório executivo sobre {{tema}} incluindo métricas, análises e recomendações...",
    author: "Maurilio Paulo",
    isShared: true,
    updatedAt: "2 sem",
  },
  {
    id: 5,
    name: "Code Review",
    description: "Revisão de código estruturada",
    content: "Revise o código {{linguagem}} abaixo considerando boas práticas, performance e segurança...",
    author: "Gustavo Scarpim",
    isShared: true,
    updatedAt: "3 sem",
  },
];

type TabType = "my" | "company";

export function PromptsPage() {
  const [activeTab, setActiveTab] = useState<TabType>("my");
  const [searchQuery, setSearchQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPrompt, setEditingPrompt] = useState<any>(null);
  const [myPromptsList, setMyPromptsList] = useState(myPrompts);
  const [companyPromptsList] = useState(companyPrompts);

  const currentPrompts = activeTab === "my" ? myPromptsList : companyPromptsList;

  const filteredPrompts = currentPrompts.filter(
    (prompt) =>
      prompt.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prompt.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prompt.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCreatePrompt = (data: any) => {
    if (editingPrompt) {
      // Update existing prompt
      setMyPromptsList(
        myPromptsList.map((prompt) =>
          prompt.id === editingPrompt.id
            ? { ...prompt, ...data, updatedAt: "Agora" }
            : prompt
        )
      );
    } else {
      // Create new prompt
      const newPrompt = {
        id: myPromptsList.length + companyPromptsList.length + 1,
        name: data.name,
        description: data.description,
        content: data.content,
        author: "Você",
        isShared: data.isShared,
        updatedAt: "Agora",
      };
      setMyPromptsList([newPrompt, ...myPromptsList]);
    }
    setEditingPrompt(null);
  };

  const handleEditPrompt = (prompt: any) => {
    setEditingPrompt(prompt);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingPrompt(null);
  };

  const handleCopyPrompt = (content: string) => {
    navigator.clipboard.writeText(content);
    // Could show a toast notification here
  };

  const handleExportPrompt = (prompt: any) => {
    const dataStr = JSON.stringify(prompt, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `prompt-${prompt.name.toLowerCase().replace(/\s+/g, '-')}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  return (
    <PageLayout maxWidth="xl">
      <PageHeader
        title="Biblioteca de Prompts"
        subtitle={`${filteredPrompts.length} prompt${filteredPrompts.length !== 1 ? 's' : ''} disponível${filteredPrompts.length !== 1 ? 'is' : ''}`}
        actions={
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 rounded-lg text-sm font-medium transition-colors">
              <Download className="w-4 h-4" />
              Importar Prompts
            </button>
            <PrimaryButton
              icon={<Plus className="w-4 h-4" />}
              size="md"
              onClick={() => setIsModalOpen(true)}
            >
              Criar Prompt
            </PrimaryButton>
          </div>
        }
      />

      {/* Info Banner */}
      <div className="mb-6 bg-gradient-to-r from-teal-50 to-blue-50 border border-teal-200 rounded-xl p-6">
        <div className="flex gap-4 mb-6">
          <div className="w-12 h-12 bg-teal-500 rounded-xl flex items-center justify-center flex-shrink-0">
            <FileText className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              O que é a Biblioteca de Prompts?
            </h3>
            <p className="text-sm text-gray-700">
              A Biblioteca de Prompts permite salvar e reutilizar instruções personalizadas para a IA.
              Crie prompts para tarefas recorrentes, compartilhe com sua equipe e aumente a produtividade.
              Use variáveis dinâmicas para tornar seus prompts ainda mais flexíveis.
            </p>
          </div>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white/80 rounded-lg p-4">
            <div className="text-center">
              <div className="w-10 h-10 bg-teal-500 rounded-lg flex items-center justify-center mx-auto mb-3">
                <span className="text-xl font-bold text-white">1</span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-1 text-sm">Criar Prompt</h4>
              <p className="text-xs text-gray-600">
                Escreva uma instrução clara e use{" "}
                <code className="px-1 py-0.5 bg-gray-200 text-xs rounded">{'{{variáveis}}'}</code>
              </p>
            </div>
          </div>

          <div className="bg-white/80 rounded-lg p-4">
            <div className="text-center">
              <div className="w-10 h-10 bg-teal-500 rounded-lg flex items-center justify-center mx-auto mb-3">
                <span className="text-xl font-bold text-white">2</span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-1 text-sm">Compartilhar (Opcional)</h4>
              <p className="text-xs text-gray-600">
                Ative o compartilhamento para que toda a equipe possa usar
              </p>
            </div>
          </div>

          <div className="bg-white/80 rounded-lg p-4">
            <div className="text-center">
              <div className="w-10 h-10 bg-teal-500 rounded-lg flex items-center justify-center mx-auto mb-3">
                <span className="text-xl font-bold text-white">3</span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-1 text-sm">Usar no Chat</h4>
              <p className="text-xs text-gray-600">
                Clique no prompt para copiar e usar em suas conversas
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs & Search */}
      <div className="mb-6 space-y-4">
        {/* Tabs */}
        <div className="flex items-center gap-2 border-b border-gray-200">
          <button
            onClick={() => setActiveTab("my")}
            className={`
              px-4 py-3 text-sm font-semibold border-b-2 transition-colors
              ${
                activeTab === "my"
                  ? "border-teal-500 text-teal-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }
            `}
          >
            Meus Prompts ({myPromptsList.length})
          </button>
          <button
            onClick={() => setActiveTab("company")}
            className={`
              px-4 py-3 text-sm font-semibold border-b-2 transition-colors
              ${
                activeTab === "company"
                  ? "border-teal-500 text-teal-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }
            `}
          >
            Prompts da Empresa ({companyPromptsList.length})
          </button>
        </div>

        {/* Search */}
        <div className="flex items-center gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Pesquisar Prompts"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
            />
          </div>
          {activeTab === "my" && myPromptsList.length > 0 && (
            <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 rounded-lg text-sm font-medium transition-colors">
              <Download className="w-4 h-4" />
              Exportar ({myPromptsList.length})
            </button>
          )}
        </div>
      </div>

      {/* Prompts Grid */}
      {filteredPrompts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredPrompts.map((prompt) => (
            <Card key={prompt.id} padding="none" hover>
              <div className="p-5 space-y-4">
                {/* Header */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      {prompt.isShared ? (
                        <Share2 className="w-4 h-4 text-teal-600" />
                      ) : (
                        <Lock className="w-4 h-4 text-gray-400" />
                      )}
                      <span
                        className={`text-xs font-semibold ${
                          prompt.isShared ? "text-teal-600" : "text-gray-500"
                        }`}
                      >
                        {prompt.isShared ? "COMPARTILHADO" : "PRIVADO"}
                      </span>
                    </div>
                    <h3 className="font-semibold text-gray-900 text-lg mb-1">
                      {prompt.name}
                    </h3>
                    <p className="text-sm text-gray-600 line-clamp-2">
                      {prompt.description}
                    </p>
                  </div>
                </div>

                {/* Content Preview */}
                <div className="bg-gray-50 rounded-lg p-3 border border-gray-200">
                  <p className="text-xs text-gray-600 line-clamp-3 font-mono">
                    {prompt.content}
                  </p>
                </div>

                {/* Metadata */}
                <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs">
                  <span className="text-gray-500">Por {prompt.author}</span>
                  <span className="text-gray-500">{prompt.updatedAt}</span>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 pt-2">
                  <button
                    onClick={() => handleCopyPrompt(prompt.content)}
                    className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-teal-500 hover:bg-teal-600 text-white rounded-lg text-sm font-medium transition-colors"
                  >
                    <Copy className="w-4 h-4" />
                    Copiar
                  </button>
                  <button
                    onClick={() => handleExportPrompt(prompt)}
                    className="flex items-center justify-center p-2 bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
                    title="Exportar prompt"
                  >
                    <FileDown className="w-4 h-4" />
                  </button>
                  {prompt.author === "Você" && (
                    <button
                      onClick={() => handleEditPrompt(prompt)}
                      className="flex items-center justify-center p-2 bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
                      title="Editar prompt"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <Card padding="lg">
          <div className="text-center py-12">
            <FileText className="w-12 h-12 mx-auto mb-4 text-gray-300" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              {searchQuery
                ? "Nenhum prompt encontrado"
                : activeTab === "my"
                ? "Você ainda não criou prompts"
                : "Nenhum prompt compartilhado ainda"}
            </h3>
            <p className="text-sm text-gray-500 mb-6">
              {searchQuery
                ? "Tente ajustar sua busca ou crie um novo prompt"
                : activeTab === "my"
                ? "Comece criando seu primeiro prompt reutilizável"
                : "Aguarde até que alguém compartilhe um prompt com a empresa"}
            </p>
            {!searchQuery && activeTab === "my" && (
              <PrimaryButton
                icon={<Plus className="w-4 h-4" />}
                onClick={() => setIsModalOpen(true)}
              >
                Criar Primeiro Prompt
              </PrimaryButton>
            )}
          </div>
        </Card>
      )}

      {/* Modal */}
      <PromptModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSave={handleCreatePrompt}
        editData={editingPrompt}
      />
    </PageLayout>
  );
}