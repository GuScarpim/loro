import { useState } from "react";
import { PageLayout, PageHeader, Card } from "../components/khon/PageLayout";
import { Edit, Plus, Play, Trash2, Copy, Settings } from "lucide-react";

interface Message {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
}

export function PlaygroundPage() {
  const [systemInstructions, setSystemInstructions] = useState(
    "Você é um assistente especializado em ajudar usuários a alcançar seus objetivos de forma clara, precisa e eficiente."
  );
  const [isEditingInstructions, setIsEditingInstructions] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "user",
      content: "como construir um cronograma efetivo de projeto de protótipo ?",
    },
    {
      id: "2",
      role: "assistant",
      content: `Com certeza! Construir um cronograma efetivo para um projeto de protótipo é crucial, pois ele difere de um projeto de produto final. O foco é na velocidade, aprendizado e iteração, não na perfeição.

Aqui está um guia completo, passo a passo, para criar um cronograma que funcione na prática.

---

### A Mentalidade Chave: Velocidade e Aprendizado

Antes de começar, lembre-se: o objetivo de um protótipo é **responder a uma pergunta ou validar uma hipótese o mais rápido possível**. O seu cronograma deve refletir essa urgência e foco.

---

### Passo 1: Definições Preliminares (Antes de Abrir a Planilha)

Um bom cronograma começa com clareza. Responda a estas perguntas com sua equipe:

1. **Qual é o objetivo principal do protótipo?**
   * *Exemplo:* "Validar se os usuários entendem nosso fluxo de cadastro" ou "Testar a usabilidade da funcionalidade de checkout."
   * Isso define o critério de sucesso. Você termina quando a pergunta é respondida.`,
    },
  ]);
  const [currentMessage, setCurrentMessage] = useState("");
  const [selectedRole, setSelectedRole] = useState<"user" | "assistant">("user");
  const [selectedModel, setSelectedModel] = useState("gemini-pro-2.5");
  const [isExecuting, setIsExecuting] = useState(false);

  const handleAddMessage = () => {
    if (!currentMessage.trim()) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      role: selectedRole,
      content: currentMessage,
    };

    setMessages([...messages, newMessage]);
    setCurrentMessage("");
  };

  const handleExecute = async () => {
    if (!currentMessage.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: currentMessage,
    };

    setMessages([...messages, userMessage]);
    setCurrentMessage("");
    setIsExecuting(true);

    // Simulate API call
    setTimeout(() => {
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content:
          "Esta é uma resposta simulada do assistente. Em produção, esta seria a resposta real do modelo de IA selecionado baseado nas instruções do sistema e no contexto da conversa.",
      };
      setMessages((prev) => [...prev, assistantMessage]);
      setIsExecuting(false);
    }, 1500);
  };

  const handleDeleteMessage = (id: string) => {
    setMessages(messages.filter((m) => m.id !== id));
  };

  const handleCopyMessage = (content: string) => {
    navigator.clipboard.writeText(content);
  };

  const getRoleLabel = (role: Message["role"]) => {
    const labels = {
      user: "USUÁRIO",
      assistant: "ASSISTANT",
      system: "SYSTEM",
    };
    return labels[role];
  };

  const getRoleColor = (role: Message["role"]) => {
    const colors = {
      user: "text-blue-700 bg-blue-50",
      assistant: "text-teal-700 bg-teal-50",
      system: "text-purple-700 bg-purple-50",
    };
    return colors[role];
  };

  return (
    <PageLayout maxWidth="full">
      {/* Header */}
      <div className="mb-8">
        <PageHeader
          title="Playground"
          subtitle="Teste e experimente modelos de IA com instruções personalizadas e diferentes configurações"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Main Chat Area */}
        <div className="lg:col-span-3 space-y-6">
          {/* System Instructions */}
          <Card>
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-base font-semibold text-gray-900 flex items-center gap-2">
                  Instruções do Sistema
                  <button
                    onClick={() => setIsEditingInstructions(!isEditingInstructions)}
                    className="p-1.5 text-gray-600 hover:text-teal-600 hover:bg-teal-50 rounded-lg transition-colors"
                    title="Editar instruções"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                </h3>
              </div>

              {isEditingInstructions ? (
                <div className="space-y-3">
                  <textarea
                    value={systemInstructions}
                    onChange={(e) => setSystemInstructions(e.target.value)}
                    rows={4}
                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 resize-none"
                  />
                  <div className="flex gap-2">
                    <button
                      onClick={() => setIsEditingInstructions(false)}
                      className="px-4 py-2 bg-teal-500 text-white rounded-lg text-sm font-medium hover:bg-teal-600 transition-colors"
                    >
                      Salvar
                    </button>
                    <button
                      onClick={() => setIsEditingInstructions(false)}
                      className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
                    >
                      Cancelar
                    </button>
                  </div>
                </div>
              ) : (
                <p className="text-sm text-gray-700 leading-relaxed">
                  {systemInstructions}
                </p>
              )}
            </div>
          </Card>

          {/* Messages Area */}
          <Card>
            <div className="p-6">
              <div className="space-y-6 mb-6 max-h-[600px] overflow-y-auto">
                {messages.map((message) => (
                  <div key={message.id} className="group">
                    <div className="flex items-start justify-between mb-3">
                      <span
                        className={`px-2.5 py-1 text-xs font-bold rounded ${getRoleColor(
                          message.role
                        )}`}
                      >
                        {getRoleLabel(message.role)}
                      </span>
                      <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={() => handleCopyMessage(message.content)}
                          className="p-1.5 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          title="Copiar"
                        >
                          <Copy className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteMessage(message.id)}
                          className="p-1.5 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="Excluir"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <div className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">
                      {message.content}
                    </div>
                  </div>
                ))}

                {isExecuting && (
                  <div className="group">
                    <div className="flex items-start justify-between mb-3">
                      <span className="px-2.5 py-1 text-xs font-bold rounded text-teal-700 bg-teal-50">
                        ASSISTANT
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <div className="flex gap-1">
                        <span className="w-2 h-2 bg-teal-500 rounded-full animate-bounce"></span>
                        <span
                          className="w-2 h-2 bg-teal-500 rounded-full animate-bounce"
                          style={{ animationDelay: "0.2s" }}
                        ></span>
                        <span
                          className="w-2 h-2 bg-teal-500 rounded-full animate-bounce"
                          style={{ animationDelay: "0.4s" }}
                        ></span>
                      </div>
                      Gerando resposta...
                    </div>
                  </div>
                )}
              </div>

              {/* Input Area */}
              <div className="border-t border-gray-200 pt-6">
                <textarea
                  value={currentMessage}
                  onChange={(e) => setCurrentMessage(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      handleExecute();
                    }
                  }}
                  placeholder="Digite a mensagem de um usuário aqui"
                  rows={3}
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 resize-none mb-4"
                />

                <div className="flex items-center gap-3">
                  <select
                    value={selectedRole}
                    onChange={(e) => setSelectedRole(e.target.value as "user" | "assistant")}
                    className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
                  >
                    <option value="user">Usuário</option>
                    <option value="assistant">Assistant</option>
                  </select>

                  <select
                    value={selectedModel}
                    onChange={(e) => setSelectedModel(e.target.value)}
                    className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 flex-1"
                  >
                    <option value="gemini-pro-2.5">Gemini Pro 2.5</option>
                    <option value="gpt-4">GPT-4</option>
                    <option value="claude-3">Claude 3</option>
                    <option value="llama-3">Llama 3</option>
                  </select>

                  <button
                    onClick={handleAddMessage}
                    className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors flex items-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    Adicionar
                  </button>

                  <button
                    onClick={handleExecute}
                    disabled={!currentMessage.trim() || isExecuting}
                    className="px-4 py-2 bg-teal-500 text-white rounded-lg text-sm font-medium hover:bg-teal-600 transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Play className="w-4 h-4" />
                    Executar
                  </button>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Settings Sidebar */}
        <div className="lg:col-span-1">
          <Card>
            <div className="p-6">
              <h3 className="text-base font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Settings className="w-4 h-4" />
                Configurações
              </h3>

              <div className="space-y-4">
                {/* Temperature */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Temperature
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="2"
                    step="0.1"
                    defaultValue="1"
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-gray-600 mt-1">
                    <span>Preciso</span>
                    <span>1.0</span>
                    <span>Criativo</span>
                  </div>
                </div>

                {/* Max Tokens */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Max Tokens
                  </label>
                  <input
                    type="number"
                    defaultValue="2048"
                    className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
                  />
                </div>

                {/* Top P */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Top P
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.1"
                    defaultValue="0.9"
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-gray-600 mt-1">
                    <span>0</span>
                    <span>0.9</span>
                    <span>1</span>
                  </div>
                </div>

                {/* Frequency Penalty */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Frequency Penalty
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="2"
                    step="0.1"
                    defaultValue="0"
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-gray-600 mt-1">
                    <span>0</span>
                    <span>1</span>
                    <span>2</span>
                  </div>
                </div>

                {/* Presence Penalty */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Presence Penalty
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="2"
                    step="0.1"
                    defaultValue="0"
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-gray-600 mt-1">
                    <span>0</span>
                    <span>1</span>
                    <span>2</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="pt-4 border-t border-gray-200 space-y-2">
                  <button className="w-full px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
                    Resetar Conversa
                  </button>
                  <button className="w-full px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
                    Exportar JSON
                  </button>
                </div>
              </div>
            </div>
          </Card>

          {/* Stats Card */}
          <Card className="mt-6">
            <div className="p-6">
              <h3 className="text-sm font-semibold text-gray-900 mb-4">
                Estatísticas
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Mensagens:</span>
                  <span className="font-semibold text-gray-900">{messages.length}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Tokens Estimados:</span>
                  <span className="font-semibold text-gray-900">~1.2K</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Custo Estimado:</span>
                  <span className="font-semibold text-teal-600">R$ 0.02</span>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </PageLayout>
  );
}
