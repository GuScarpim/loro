import { useState } from "react";
import { PageLayout, PageHeader, Card } from "../components/khon/PageLayout";
import {
  Wand2,
  Sparkles,
  Save,
  RotateCcw,
  Copy,
  Check,
  Zap,
  DollarSign,
  Clock,
  FileText,
  TrendingUp,
  Activity,
  ChevronDown,
  ChevronUp,
  AlertCircle,
  Info,
} from "lucide-react";

type AIModel = "optimal" | "balanced" | "light" | "grammar" | "summary";

interface ModelInfo {
  id: AIModel;
  name: string;
  displayName: string;
  description: string;
  tokenConsumption: "baixo" | "médio" | "alto" | "muito-alto";
  tokenLimit: string;
  speed: "muito-rápida" | "rápida" | "moderada";
  cost: "baixo" | "médio" | "alto";
  relevance: "baixa" | "média" | "média-alta" | "alta";
  icon: string;
  color: string;
  useCases: string[];
}

export function MagicWandPage() {
  const [promptBase, setPromptBase] = useState(
    `Por favor, revise o seguinte texto focando em:

1. Clareza e fluidez da escrita
2. Correção gramatical e ortográfica
3. Melhoria na estrutura das frases
4. Coerência e coesão textual
5. Tom profissional e adequado

Mantenha o significado original do texto e preserve informações importantes. Forneça uma versão revisada e melhorada.`
  );

  const [selectedModel, setSelectedModel] = useState<AIModel>("balanced");
  const [copied, setCopied] = useState(false);
  const [saved, setSaved] = useState(false);
  const [showModelDetails, setShowModelDetails] = useState<AIModel | null>(null);

  const defaultPrompt = `Por favor, revise o seguinte texto focando em:

1. Clareza e fluidez da escrita
2. Correção gramatical e ortográfica
3. Melhoria na estrutura das frases
4. Coerência e coesão textual
5. Tom profissional e adequado

Mantenha o significado original do texto e preserve informações importantes. Forneça uma versão revisada e melhorada.`;

  const models: ModelInfo[] = [
    {
      id: "optimal",
      name: "GPT-4 Turbo",
      displayName: "Modelo Ótimo",
      description: "Modelo mais avançado, ideal para revisões complexas que exigem grande nuance, criatividade ou raciocínio profundo. Excelente para contextos intrincados.",
      tokenConsumption: "muito-alto",
      tokenLimit: "128K tokens",
      speed: "moderada",
      cost: "alto",
      relevance: "alta",
      icon: "⭐",
      color: "purple",
      useCases: [
        "Artigos científicos e técnicos",
        "Conteúdo criativo complexo",
        "Análise contextual profunda",
        "Adaptação de tom para públicos específicos"
      ]
    },
    {
      id: "balanced",
      name: "GPT-3.5 Turbo",
      displayName: "Modelo Equilíbrio",
      description: "Excelente custo-benefício para revisões gerais. Confiável para a maioria dos textos padrão com boa qualidade e velocidade.",
      tokenConsumption: "médio",
      tokenLimit: "16K tokens",
      speed: "rápida",
      cost: "médio",
      relevance: "média",
      icon: "⚖️",
      color: "teal",
      useCases: [
        "Posts de blog",
        "E-mails corporativos",
        "Documentos gerais",
        "Conteúdo para redes sociais"
      ]
    },
    {
      id: "light",
      name: "Claude Instant",
      displayName: "Modelo Leve",
      description: "Rápido e econômico, adequado para revisões simples como correções ortográficas e gramaticais básicas.",
      tokenConsumption: "baixo",
      tokenLimit: "100K tokens",
      speed: "muito-rápida",
      cost: "baixo",
      relevance: "baixa",
      icon: "⚡",
      color: "blue",
      useCases: [
        "Correções rápidas",
        "Revisão ortográfica",
        "Textos curtos",
        "Alto volume de processamento"
      ]
    },
    {
      id: "grammar",
      name: "LanguageTool AI",
      displayName: "Modelo Especializado em Gramática",
      description: "Treinado especificamente para detectar e corrigir erros gramaticais, ortográficos e de estilo com alta precisão linguística.",
      tokenConsumption: "médio",
      tokenLimit: "50K tokens",
      speed: "rápida",
      cost: "médio",
      relevance: "média-alta",
      icon: "✏️",
      color: "green",
      useCases: [
        "Correção gramatical",
        "Revisão de estilo",
        "Documentos formais",
        "Textos acadêmicos"
      ]
    },
    {
      id: "summary",
      name: "Claude Sonnet",
      displayName: "Modelo de Resumo/Condensação",
      description: "Focado em reduzir texto ao essencial, mantendo informações-chave. Útil para sumarização e condensação de conteúdo.",
      tokenConsumption: "médio",
      tokenLimit: "200K tokens",
      speed: "moderada",
      cost: "médio",
      relevance: "média",
      icon: "📝",
      color: "orange",
      useCases: [
        "Resumos executivos",
        "Condensação de relatórios",
        "Sínteses de documentos longos",
        "Extração de pontos-chave"
      ]
    }
  ];

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
    console.log("Prompt salvo:", promptBase);
  };

  const handleReset = () => {
    setPromptBase(defaultPrompt);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(promptBase);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleExecute = () => {
    console.log("Executando revisão com modelo:", selectedModel);
    console.log("Prompt:", promptBase);
  };

  const getColorClasses = (color: string, selected: boolean) => {
    const colors: Record<string, { border: string; bg: string; text: string; badge: string }> = {
      purple: {
        border: selected ? "border-purple-500" : "border-gray-200",
        bg: selected ? "bg-purple-50" : "bg-white",
        text: "text-purple-600",
        badge: "bg-purple-100 text-purple-700"
      },
      teal: {
        border: selected ? "border-teal-500" : "border-gray-200",
        bg: selected ? "bg-teal-50" : "bg-white",
        text: "text-teal-600",
        badge: "bg-teal-100 text-teal-700"
      },
      blue: {
        border: selected ? "border-blue-500" : "border-gray-200",
        bg: selected ? "bg-blue-50" : "bg-white",
        text: "text-blue-600",
        badge: "bg-blue-100 text-blue-700"
      },
      green: {
        border: selected ? "border-green-500" : "border-gray-200",
        bg: selected ? "bg-green-50" : "bg-white",
        text: "text-green-600",
        badge: "bg-green-100 text-green-700"
      },
      orange: {
        border: selected ? "border-orange-500" : "border-gray-200",
        bg: selected ? "bg-orange-50" : "bg-white",
        text: "text-orange-600",
        badge: "bg-orange-100 text-orange-700"
      }
    };
    return colors[color];
  };

  const getMetricColor = (value: string) => {
    const colorMap: Record<string, string> = {
      "muito-alto": "text-red-600",
      "alto": "text-orange-600",
      "médio": "text-yellow-600",
      "média-alta": "text-teal-600",
      "baixo": "text-green-600",
      "muito-rápida": "text-green-600",
      "rápida": "text-teal-600",
      "moderada": "text-yellow-600",
      "baixa": "text-orange-600",
      "média": "text-teal-600",
      "alta": "text-green-600"
    };
    return colorMap[value] || "text-gray-600";
  };

  const selectedModelInfo = models.find(m => m.id === selectedModel);

  return (
    <PageLayout maxWidth="full">
      {/* Header */}
      <div className="mb-8">
        <PageHeader
          title="Varinha Mágica"
          subtitle="Gerencie prompts e otimize a seleção de modelos de IA para revisões de texto"
        />
      </div>

      <div className="max-w-7xl mx-auto space-y-8">
        {/* Informativo */}
        <div className="flex items-start gap-3 p-4 bg-teal-50 border border-teal-200 rounded-lg">
          <Info className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-teal-900 mb-1">
              Administrador da Varinha Mágica
            </p>
            <p className="text-xs text-teal-700">
              Otimize a qualidade, eficiência e custo das revisões de IA. Modifique o prompt base e selecione o modelo mais adequado para cada tarefa.
            </p>
          </div>
        </div>

        {/* SEÇÃO 1: GESTÃO DO PROMPT BASE */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-teal-500 rounded-lg flex items-center justify-center">
              <Wand2 className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900">
                Seção 1: Gestão do Prompt Base
              </h2>
              <p className="text-sm text-gray-600">
                Edite o prompt mestre que guia a IA na geração das revisões
              </p>
            </div>
          </div>

          <Card>
            <div className="p-6">
              <div className="mb-4">
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Prompt Base Atual
                </label>
                <p className="text-xs text-gray-600 mb-3">
                  Seja claro e específico. Forneça contexto, restrições e exemplos quando possível.
                </p>
                <textarea
                  value={promptBase}
                  onChange={(e) => setPromptBase(e.target.value)}
                  rows={10}
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-sm font-mono focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 resize-none"
                />
                <p className="text-xs text-gray-500 mt-2">
                  {promptBase.length} caracteres
                </p>
              </div>

              {/* Dicas de Edição */}
              <div className="mb-4 p-4 bg-gray-50 rounded-lg">
                <h4 className="text-xs font-semibold text-gray-900 mb-2">
                  💡 Dicas para Edição do Prompt:
                </h4>
                <ul className="space-y-1.5">
                  <li className="text-xs text-gray-700">
                    <strong>Clareza:</strong> Seja específico sobre o que espera da revisão
                  </li>
                  <li className="text-xs text-gray-700">
                    <strong>Contexto:</strong> Indique o tipo de texto (técnico, blog, e-mail, etc.)
                  </li>
                  <li className="text-xs text-gray-700">
                    <strong>Restrições:</strong> Defina limites de palavras, estilo ou formato
                  </li>
                  <li className="text-xs text-gray-700">
                    <strong>Iteração:</strong> Teste e ajuste - pequenas mudanças têm grande impacto
                  </li>
                </ul>
              </div>

              {/* Ações */}
              <div className="flex gap-2">
                <button
                  onClick={handleSave}
                  className="flex items-center gap-2 px-4 py-2.5 bg-teal-500 text-white rounded-lg text-sm font-medium hover:bg-teal-600 transition-colors"
                >
                  {saved ? (
                    <>
                      <Check className="w-4 h-4" />
                      Salvo!
                    </>
                  ) : (
                    <>
                      <Save className="w-4 h-4" />
                      Salvar Novo Prompt
                    </>
                  )}
                </button>
                <button
                  onClick={handleReset}
                  className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                  Resetar para Padrão
                </button>
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4" />
                      Copiado!
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      Copiar Prompt
                    </>
                  )}
                </button>
              </div>
            </div>
          </Card>
        </div>

        {/* SEÇÃO 2: SELEÇÃO DE MODELO DE IA */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900">
                Seção 2: Seleção do Modelo de IA
              </h2>
              <p className="text-sm text-gray-600">
                Escolha o modelo mais adequado considerando qualidade, velocidade e custo
              </p>
            </div>
          </div>

          {/* Grid de Modelos */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
            {models.map((model) => {
              const colors = getColorClasses(model.color, selectedModel === model.id);
              const isExpanded = showModelDetails === model.id;

              return (
                <Card key={model.id}>
                  <button
                    onClick={() => setSelectedModel(model.id)}
                    className={`w-full text-left p-5 border-2 rounded-lg transition-all ${colors.border} ${colors.bg}`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl">{model.icon}</span>
                        <div>
                          <h3 className="text-sm font-semibold text-gray-900">
                            {model.displayName}
                          </h3>
                          <p className="text-xs text-gray-600">{model.name}</p>
                        </div>
                      </div>
                      {selectedModel === model.id && (
                        <Check className={`w-5 h-5 ${colors.text} flex-shrink-0`} />
                      )}
                    </div>

                    <p className="text-xs text-gray-700 mb-3 line-clamp-2">
                      {model.description}
                    </p>

                    {/* Métricas Rápidas */}
                    <div className="grid grid-cols-2 gap-2 mb-3">
                      <div className="flex items-center gap-1.5">
                        <DollarSign className="w-3.5 h-3.5 text-gray-500" />
                        <span className={`text-xs font-medium ${getMetricColor(model.cost)}`}>
                          Custo {model.cost}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Zap className="w-3.5 h-3.5 text-gray-500" />
                        <span className={`text-xs font-medium ${getMetricColor(model.speed)}`}>
                          {model.speed}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <FileText className="w-3.5 h-3.5 text-gray-500" />
                        <span className="text-xs text-gray-700">{model.tokenLimit}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <TrendingUp className="w-3.5 h-3.5 text-gray-500" />
                        <span className={`text-xs font-medium ${getMetricColor(model.relevance)}`}>
                          {model.relevance}
                        </span>
                      </div>
                    </div>

                    {/* Toggle Detalhes */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setShowModelDetails(isExpanded ? null : model.id);
                      }}
                      className="w-full flex items-center justify-center gap-1 text-xs font-medium text-gray-600 hover:text-gray-900 pt-2 border-t border-gray-200"
                    >
                      {isExpanded ? (
                        <>
                          <ChevronUp className="w-3.5 h-3.5" />
                          Ocultar detalhes
                        </>
                      ) : (
                        <>
                          <ChevronDown className="w-3.5 h-3.5" />
                          Ver mais detalhes
                        </>
                      )}
                    </button>
                  </button>

                  {/* Detalhes Expandidos */}
                  {isExpanded && (
                    <div className="px-5 pb-5 space-y-3 border-t border-gray-200 pt-4">
                      <div>
                        <h4 className="text-xs font-semibold text-gray-900 mb-2">
                          📊 Especificações Técnicas:
                        </h4>
                        <div className="space-y-1.5">
                          <div className="flex justify-between text-xs">
                            <span className="text-gray-600">Consumo de Tokens:</span>
                            <span className={`font-medium ${getMetricColor(model.tokenConsumption)}`}>
                              {model.tokenConsumption}
                            </span>
                          </div>
                          <div className="flex justify-between text-xs">
                            <span className="text-gray-600">Limite de Contexto:</span>
                            <span className="font-medium text-gray-900">{model.tokenLimit}</span>
                          </div>
                          <div className="flex justify-between text-xs">
                            <span className="text-gray-600">Velocidade:</span>
                            <span className={`font-medium ${getMetricColor(model.speed)}`}>
                              {model.speed}
                            </span>
                          </div>
                          <div className="flex justify-between text-xs">
                            <span className="text-gray-600">Relevância:</span>
                            <span className={`font-medium ${getMetricColor(model.relevance)}`}>
                              {model.relevance}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div>
                        <h4 className="text-xs font-semibold text-gray-900 mb-2">
                          ✨ Casos de Uso Ideais:
                        </h4>
                        <ul className="space-y-1">
                          {model.useCases.map((useCase, idx) => (
                            <li key={idx} className="text-xs text-gray-700 flex items-start gap-1.5">
                              <span className={`${colors.text} mt-0.5`}>•</span>
                              {useCase}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </Card>
              );
            })}
          </div>

          {/* Modelo Selecionado - Resumo */}
          {selectedModelInfo && (
            <Card>
              <div className="p-6">
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 ${getColorClasses(selectedModelInfo.color, true).badge} rounded-lg flex items-center justify-center text-2xl`}>
                    {selectedModelInfo.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-base font-semibold text-gray-900">
                        Modelo Selecionado: {selectedModelInfo.displayName}
                      </h3>
                      <span className={`px-2 py-0.5 ${getColorClasses(selectedModelInfo.color, true).badge} text-xs font-medium rounded`}>
                        {selectedModelInfo.name}
                      </span>
                    </div>
                    <p className="text-sm text-gray-700 mb-4">
                      {selectedModelInfo.description}
                    </p>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="flex items-center gap-2">
                        <DollarSign className="w-4 h-4 text-gray-500" />
                        <div>
                          <p className="text-[10px] text-gray-600 uppercase">Custo</p>
                          <p className={`text-sm font-semibold ${getMetricColor(selectedModelInfo.cost)}`}>
                            {selectedModelInfo.cost.charAt(0).toUpperCase() + selectedModelInfo.cost.slice(1)}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-gray-500" />
                        <div>
                          <p className="text-[10px] text-gray-600 uppercase">Velocidade</p>
                          <p className={`text-sm font-semibold ${getMetricColor(selectedModelInfo.speed)}`}>
                            {selectedModelInfo.speed.charAt(0).toUpperCase() + selectedModelInfo.speed.slice(1)}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <FileText className="w-4 h-4 text-gray-500" />
                        <div>
                          <p className="text-[10px] text-gray-600 uppercase">Limite</p>
                          <p className="text-sm font-semibold text-gray-900">
                            {selectedModelInfo.tokenLimit}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Activity className="w-4 h-4 text-gray-500" />
                        <div>
                          <p className="text-[10px] text-gray-600 uppercase">Relevância</p>
                          <p className={`text-sm font-semibold ${getMetricColor(selectedModelInfo.relevance)}`}>
                            {selectedModelInfo.relevance.charAt(0).toUpperCase() + selectedModelInfo.relevance.slice(1)}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          )}

          {/* Critérios de Escolha */}
          <div className="mt-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
            <div className="flex items-start gap-2 mb-3">
              <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <h4 className="text-sm font-semibold text-amber-900">
                Critérios para Escolha do Modelo
              </h4>
            </div>
            <div className="grid md:grid-cols-2 gap-3 text-xs text-amber-800">
              <div>
                <strong>Alta Complexidade:</strong> Contexto profundo, nuances, criatividade → Modelo Ótimo
              </div>
              <div>
                <strong>Média Complexidade:</strong> Revisões gerais, melhoria de estilo → Modelo Equilíbrio
              </div>
              <div>
                <strong>Baixa Complexidade:</strong> Correções básicas, ortografia → Modelo Leve ou Gramática
              </div>
              <div>
                <strong>Sumarização:</strong> Condensar conteúdo, extrair essência → Modelo de Resumo
              </div>
            </div>
          </div>
        </div>

        {/* Botão de Execução */}
        <div className="flex justify-center">
          <button
            onClick={handleExecute}
            className="flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-teal-500 to-purple-500 text-white rounded-lg text-base font-semibold hover:from-teal-600 hover:to-purple-600 transition-all shadow-lg hover:shadow-xl"
          >
            <Wand2 className="w-5 h-5" />
            Executar Revisão com {selectedModelInfo?.displayName}
            <Sparkles className="w-5 h-5" />
          </button>
        </div>
      </div>
    </PageLayout>
  );
}
