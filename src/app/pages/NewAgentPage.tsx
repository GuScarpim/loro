import { useState } from "react";
import { 
  ArrowLeft, 
  ArrowRight, 
  Bot, 
  Plus, 
  X, 
  Database, 
  Cpu, 
  Link2, 
  FileText,
  Check
} from "lucide-react";
import { PageLayout, PageHeader, Card } from "../components/khon/PageLayout";
import { PrimaryButton } from "../components/khon/PrimaryButton";

interface Task {
  id: number;
  name: string;
  model: string;
  prompt: string;
  connectors: string[];
  databases: string[];
}

interface AgentData {
  name: string;
  description: string;
  category: string;
  scope: string;
}

interface NewAgentPageProps {
  onBack?: () => void;
}

export function NewAgentPage({ onBack }: NewAgentPageProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [agentData, setAgentData] = useState<AgentData>({
    name: "",
    description: "",
    category: "",
    scope: "pessoal"
  });

  const [tasks, setTasks] = useState<Task[]>([]);
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const categories = [
    "Financeiro",
    "Marketing",
    "RH",
    "Vendas",
    "TI",
    "Operações",
    "Atendimento ao Cliente",
    "Produto"
  ];

  const models = [
    "GPT-4",
    "GPT-3.5 Turbo",
    "Claude 3 Opus",
    "Claude 3 Sonnet",
    "Gemini Pro",
    "Gemini Lite 2.5"
  ];

  const availableConnectors = [
    "API REST",
    "Webhook",
    "Slack",
    "Microsoft Teams",
    "Google Sheets",
    "Salesforce",
    "HubSpot"
  ];

  const availableDatabases = [
    "Base de Conhecimento - Oráculo",
    "Base de Conhecimento - Romi",
    "Base de Conhecimento - Fitness",
    "Documentos Corporativos",
    "FAQ Produtos"
  ];

  const handleAddTask = () => {
    if (editingTask) {
      setTasks(tasks.map(t => t.id === editingTask.id ? editingTask : t));
    } else {
      const newTask: Task = {
        id: Date.now(),
        name: `Tarefa ${tasks.length + 1}`,
        model: "",
        prompt: "",
        connectors: [],
        databases: []
      };
      setTasks([...tasks, newTask]);
      setEditingTask(newTask);
      setShowTaskForm(true);
    }
  };

  const handleRemoveTask = (taskId: number) => {
    setTasks(tasks.filter(t => t.id !== taskId));
  };

  const handleSaveTask = () => {
    if (editingTask) {
      setTasks(tasks.map(t => t.id === editingTask.id ? editingTask : t));
    }
    setShowTaskForm(false);
    setEditingTask(null);
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setShowTaskForm(true);
  };

  const canProceedStep1 = agentData.name && agentData.description && agentData.category;
  const canProceedStep2 = tasks.length > 0 && tasks.every(t => t.model && t.prompt);

  return (
    <PageLayout maxWidth="4xl">
      <PageHeader
        title="Criar Novo Agente"
        subtitle="Configure seu agente de IA personalizado em poucos passos"
        actions={
          onBack && (
            <button
              onClick={onBack}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Voltar
            </button>
          )
        }
      />

      {/* Progress Steps */}
      <div className="mb-8">
        <div className="flex items-center justify-between max-w-2xl mx-auto">
          {/* Step 1 */}
          <div className="flex items-center gap-3 flex-1">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-colors ${
              currentStep >= 1 ? 'bg-teal-500 text-white' : 'bg-gray-200 text-gray-500'
            }`}>
              {currentStep > 1 ? <Check className="w-5 h-5" /> : '1'}
            </div>
            <div>
              <p className={`text-sm font-medium ${currentStep >= 1 ? 'text-gray-900' : 'text-gray-500'}`}>
                Informações Básicas
              </p>
              <p className="text-xs text-gray-500">Nome, descrição e categoria</p>
            </div>
          </div>

          {/* Divider */}
          <div className={`h-px w-16 mx-4 ${currentStep > 1 ? 'bg-teal-500' : 'bg-gray-300'}`} />

          {/* Step 2 */}
          <div className="flex items-center gap-3 flex-1">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-colors ${
              currentStep >= 2 ? 'bg-teal-500 text-white' : 'bg-gray-200 text-gray-500'
            }`}>
              2
            </div>
            <div>
              <p className={`text-sm font-medium ${currentStep >= 2 ? 'text-gray-900' : 'text-gray-500'}`}>
                Tarefas do Agente
              </p>
              <p className="text-xs text-gray-500">Configurar ações e prompts</p>
            </div>
          </div>
        </div>
      </div>

      {/* Step 1: Basic Information */}
      {currentStep === 1 && (
        <Card>
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-teal-50 rounded-xl flex items-center justify-center flex-shrink-0">
                <Bot className="w-6 h-6 text-teal-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900 mb-1">
                  Configurações Iniciais
                </h3>
                <p className="text-sm text-gray-600">
                  Defina as informações básicas do seu agente de IA
                </p>
              </div>
            </div>

            {/* Form Fields */}
            <div className="space-y-5 pt-4">
              {/* Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nome do Agente *
                </label>
                <input
                  type="text"
                  value={agentData.name}
                  onChange={(e) => setAgentData({ ...agentData, name: e.target.value })}
                  placeholder="Ex: Assistente Financeiro, Analista de Marketing..."
                  className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Descrição *
                </label>
                <textarea
                  value={agentData.description}
                  onChange={(e) => setAgentData({ ...agentData, description: e.target.value })}
                  placeholder="Descreva o propósito e as responsabilidades deste agente..."
                  rows={4}
                  className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 resize-none"
                />
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Categoria *
                </label>
                <select
                  value={agentData.category}
                  onChange={(e) => setAgentData({ ...agentData, category: e.target.value })}
                  className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
                >
                  <option value="">Selecione uma categoria</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              {/* Scope */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Alcance *
                </label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="scope"
                      value="pessoal"
                      checked={agentData.scope === "pessoal"}
                      onChange={(e) => setAgentData({ ...agentData, scope: e.target.value })}
                      className="w-4 h-4 text-teal-600 focus:ring-teal-500"
                    />
                    <span className="text-sm text-gray-700">Pessoal</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="scope"
                      value="equipe"
                      checked={agentData.scope === "equipe"}
                      onChange={(e) => setAgentData({ ...agentData, scope: e.target.value })}
                      className="w-4 h-4 text-teal-600 focus:ring-teal-500"
                    />
                    <span className="text-sm text-gray-700">Equipe</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="scope"
                      value="empresa"
                      checked={agentData.scope === "empresa"}
                      onChange={(e) => setAgentData({ ...agentData, scope: e.target.value })}
                      className="w-4 h-4 text-teal-600 focus:ring-teal-500"
                    />
                    <span className="text-sm text-gray-700">Empresa Inteira</span>
                  </label>
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  Define quem poderá visualizar e utilizar este agente
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end gap-3 pt-6 border-t border-gray-200">
              <PrimaryButton
                onClick={() => setCurrentStep(2)}
                disabled={!canProceedStep1}
                icon={<ArrowRight className="w-4 h-4" />}
                iconPosition="right"
              >
                Próximo: Configurar Tarefas
              </PrimaryButton>
            </div>
          </div>
        </Card>
      )}

      {/* Step 2: Tasks Configuration */}
      {currentStep === 2 && (
        <div className="space-y-6">
          <Card>
            <div className="space-y-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4 flex-1">
                  <div className="w-12 h-12 bg-teal-50 rounded-xl flex items-center justify-center flex-shrink-0">
                    <FileText className="w-6 h-6 text-teal-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">
                      Tarefas do Agente
                    </h3>
                    <p className="text-sm text-gray-600">
                      Configure as tarefas que seu agente poderá executar
                    </p>
                  </div>
                </div>
                <PrimaryButton
                  onClick={handleAddTask}
                  icon={<Plus className="w-4 h-4" />}
                  size="sm"
                >
                  Adicionar Tarefa
                </PrimaryButton>
              </div>

              {/* Tasks List */}
              {tasks.length > 0 ? (
                <div className="space-y-3 pt-4">
                  {tasks.map((task, index) => (
                    <div
                      key={task.id}
                      className="bg-gray-50 border border-gray-200 rounded-lg p-4 hover:border-teal-300 transition-colors"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="px-2 py-0.5 bg-teal-100 text-teal-700 text-xs font-semibold rounded">
                              TAREFA {index + 1}
                            </span>
                            {task.model && (
                              <span className="text-xs text-gray-500">• {task.model}</span>
                            )}
                          </div>
                          <p className="text-sm font-medium text-gray-900 mb-1">
                            {task.name || `Tarefa ${index + 1}`}
                          </p>
                          {task.prompt && (
                            <p className="text-xs text-gray-600 line-clamp-2 mb-2">
                              {task.prompt}
                            </p>
                          )}
                          <div className="flex gap-4 text-xs text-gray-500">
                            {task.connectors.length > 0 && (
                              <span>🔗 {task.connectors.length} conectores</span>
                            )}
                            {task.databases.length > 0 && (
                              <span>📚 {task.databases.length} bases</span>
                            )}
                          </div>
                        </div>
                        <div className="flex gap-1">
                          <button
                            onClick={() => handleEditTask(task)}
                            className="p-2 text-gray-400 hover:text-teal-600 hover:bg-white rounded-lg transition-colors"
                          >
                            <FileText className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleRemoveTask(task.id)}
                            className="p-2 text-gray-400 hover:text-red-600 hover:bg-white rounded-lg transition-colors"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-200">
                  <FileText className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                  <p className="text-sm text-gray-600 mb-4">
                    Nenhuma tarefa adicionada ainda
                  </p>
                  <PrimaryButton
                    onClick={handleAddTask}
                    icon={<Plus className="w-4 h-4" />}
                    size="sm"
                  >
                    Adicionar Primeira Tarefa
                  </PrimaryButton>
                </div>
              )}
            </div>
          </Card>

          {/* Task Form Modal */}
          {showTaskForm && editingTask && (
            <Card>
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Configurar Tarefa
                  </h3>
                  <button
                    onClick={() => {
                      setShowTaskForm(false);
                      setEditingTask(null);
                    }}
                    className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Task Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nome da Tarefa
                  </label>
                  <input
                    type="text"
                    value={editingTask.name}
                    onChange={(e) => setEditingTask({ ...editingTask, name: e.target.value })}
                    placeholder="Ex: Gerar relatório, Analisar dados..."
                    className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
                  />
                </div>

                {/* Model Selection */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Cpu className="w-4 h-4 inline mr-1" />
                    Modelo de IA *
                  </label>
                  <select
                    value={editingTask.model}
                    onChange={(e) => setEditingTask({ ...editingTask, model: e.target.value })}
                    className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
                  >
                    <option value="">Selecione um modelo</option>
                    {models.map((model) => (
                      <option key={model} value={model}>{model}</option>
                    ))}
                  </select>
                </div>

                {/* Prompt */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Prompt do Sistema *
                  </label>
                  <textarea
                    value={editingTask.prompt}
                    onChange={(e) => setEditingTask({ ...editingTask, prompt: e.target.value })}
                    placeholder="Defina o comportamento e instruções para esta tarefa..."
                    rows={4}
                    className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 resize-none"
                  />
                </div>

                {/* Connectors */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Link2 className="w-4 h-4 inline mr-1" />
                    Conectores (opcional)
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {availableConnectors.map((connector) => (
                      <label key={connector} className="flex items-center gap-2 p-3 border border-gray-200 rounded-lg hover:border-teal-300 cursor-pointer transition-colors">
                        <input
                          type="checkbox"
                          checked={editingTask.connectors.includes(connector)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setEditingTask({
                                ...editingTask,
                                connectors: [...editingTask.connectors, connector]
                              });
                            } else {
                              setEditingTask({
                                ...editingTask,
                                connectors: editingTask.connectors.filter(c => c !== connector)
                              });
                            }
                          }}
                          className="w-4 h-4 text-teal-600 rounded focus:ring-teal-500"
                        />
                        <span className="text-sm text-gray-700">{connector}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Databases */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Database className="w-4 h-4 inline mr-1" />
                    Bases de Conhecimento (opcional)
                  </label>
                  <div className="space-y-2">
                    {availableDatabases.map((db) => (
                      <label key={db} className="flex items-center gap-2 p-3 border border-gray-200 rounded-lg hover:border-teal-300 cursor-pointer transition-colors">
                        <input
                          type="checkbox"
                          checked={editingTask.databases.includes(db)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setEditingTask({
                                ...editingTask,
                                databases: [...editingTask.databases, db]
                              });
                            } else {
                              setEditingTask({
                                ...editingTask,
                                databases: editingTask.databases.filter(d => d !== db)
                              });
                            }
                          }}
                          className="w-4 h-4 text-teal-600 rounded focus:ring-teal-500"
                        />
                        <span className="text-sm text-gray-700">{db}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Save Button */}
                <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
                  <button
                    onClick={() => {
                      setShowTaskForm(false);
                      setEditingTask(null);
                    }}
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Cancelar
                  </button>
                  <PrimaryButton
                    onClick={handleSaveTask}
                    disabled={!editingTask.model || !editingTask.prompt}
                  >
                    Salvar Tarefa
                  </PrimaryButton>
                </div>
              </div>
            </Card>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between">
            <button
              onClick={() => setCurrentStep(1)}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Voltar
            </button>
            <PrimaryButton
              onClick={onBack}
              disabled={!canProceedStep2}
              icon={<Check className="w-4 h-4" />}
            >
              Criar Agente
            </PrimaryButton>
          </div>
        </div>
      )}
    </PageLayout>
  );
}
