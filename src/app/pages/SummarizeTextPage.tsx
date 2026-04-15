import { useState } from "react";
import { PageLayout, PageHeader, Card } from "../components/khon/PageLayout";
import {
  FileText,
  Upload,
  Link2,
  Type,
  Sparkles,
  Copy,
  Download,
  RotateCw,
  Check,
  Zap,
  AlignLeft,
  List,
  MessageSquare,
} from "lucide-react";

type InputMethod = "text" | "file" | "url";
type SummarySize = "short" | "medium" | "long" | "bullets";

export function SummarizeTextPage() {
  const [inputMethod, setInputMethod] = useState<InputMethod>("text");
  const [inputText, setInputText] = useState("");
  const [summarySize, setSummarySize] = useState<SummarySize>("medium");
  const [summary, setSummary] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  const inputMethods = [
    {
      id: "text" as InputMethod,
      label: "Texto Direto",
      icon: <Type className="w-5 h-5" />,
      description: "Cole ou digite seu texto",
    },
    {
      id: "file" as InputMethod,
      label: "Arquivo",
      icon: <Upload className="w-5 h-5" />,
      description: "PDF, DOCX, TXT",
    },
    {
      id: "url" as InputMethod,
      label: "URL",
      icon: <Link2 className="w-5 h-5" />,
      description: "Link de artigo ou página",
    },
  ];

  const summarySizes = [
    {
      id: "short" as SummarySize,
      label: "Curto",
      description: "2-3 frases",
      icon: <Zap className="w-4 h-4" />,
      color: "green",
      example: "~50 palavras",
    },
    {
      id: "medium" as SummarySize,
      label: "Médio",
      description: "1 parágrafo",
      icon: <AlignLeft className="w-4 h-4" />,
      color: "blue",
      example: "~150 palavras",
    },
    {
      id: "long" as SummarySize,
      label: "Longo",
      description: "2-3 parágrafos",
      icon: <FileText className="w-4 h-4" />,
      color: "purple",
      example: "~300 palavras",
    },
    {
      id: "bullets" as SummarySize,
      label: "Tópicos",
      description: "Lista de pontos-chave",
      icon: <List className="w-4 h-4" />,
      color: "orange",
      example: "5-8 itens",
    },
  ];

  const handleGenerate = () => {
    setIsGenerating(true);
    
    // Simular geração de resumo
    setTimeout(() => {
      const mockSummaries: Record<SummarySize, string> = {
        short: "Este artigo explora os fundamentos da inteligência artificial e seu impacto na sociedade moderna. A IA está revolucionando diversas indústrias através da automação inteligente e análise de dados em larga escala.",
        medium: "Este artigo fornece uma visão abrangente sobre os fundamentos da inteligência artificial (IA) e como ela está transformando a sociedade contemporânea. A IA utiliza algoritmos avançados e aprendizado de máquina para processar grandes volumes de dados, identificar padrões e tomar decisões autônomas. Suas aplicações vão desde assistentes virtuais e sistemas de recomendação até veículos autônomos e diagnósticos médicos. O texto também discute os desafios éticos, incluindo questões de privacidade, viés algorítmico e o impacto no mercado de trabalho.",
        long: "Este artigo oferece uma análise detalhada dos fundamentos da inteligência artificial (IA) e seu papel transformador na sociedade moderna. A IA, que engloba tecnologias como aprendizado de máquina, processamento de linguagem natural e visão computacional, permite que sistemas computacionais executem tarefas que tradicionalmente requeriam inteligência humana.\n\nO texto explora diversas aplicações práticas da IA em setores como saúde, onde auxilia em diagnósticos mais precisos; transporte, com o desenvolvimento de veículos autônomos; e finanças, através de sistemas de detecção de fraudes e análise preditiva. Além disso, discute como assistentes virtuais e chatbots estão revolucionando o atendimento ao cliente.\n\nPor fim, o artigo aborda importantes considerações éticas e sociais, incluindo preocupações com privacidade de dados, potencial viés em algoritmos, transparência nas decisões automatizadas e o impacto da automação no mercado de trabalho. Enfatiza a necessidade de desenvolver IA de forma responsável e inclusiva.",
        bullets: `• A inteligência artificial (IA) está revolucionando múltiplos setores da sociedade moderna
• Principais tecnologias incluem aprendizado de máquina, processamento de linguagem natural e visão computacional
• Aplicações práticas abrangem saúde (diagnósticos), transporte (veículos autônomos) e finanças (detecção de fraudes)
• Assistentes virtuais e chatbots estão transformando o atendimento ao cliente
• Desafios éticos incluem privacidade de dados, viés algorítmico e transparência
• Impacto significativo no mercado de trabalho através da automação
• Necessidade de desenvolvimento responsável e inclusivo da IA
• IA processa grandes volumes de dados para identificar padrões e tomar decisões autônomas`,
      };

      setSummary(mockSummaries[summarySize]);
      setIsGenerating(false);
    }, 2500);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([summary], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "resumo.txt";
    a.click();
  };

  const canGenerate = inputText.trim().length > 50;

  const getColorClasses = (color: string) => {
    const colors: Record<string, { bg: string; text: string; border: string }> = {
      green: {
        bg: "bg-green-50",
        text: "text-green-600",
        border: "border-green-500",
      },
      blue: {
        bg: "bg-blue-50",
        text: "text-blue-600",
        border: "border-blue-500",
      },
      purple: {
        bg: "bg-purple-50",
        text: "text-purple-600",
        border: "border-purple-500",
      },
      orange: {
        bg: "bg-orange-50",
        text: "text-orange-600",
        border: "border-orange-500",
      },
    };
    return colors[color];
  };

  return (
    <PageLayout maxWidth="full">
      {/* Header */}
      <div className="mb-8">
        <PageHeader
          title="Resumir Textos"
          subtitle="Transforme textos longos em resumos concisos e informativos"
        />
      </div>

      <div className="max-w-6xl mx-auto space-y-6">
        {/* PASSO A PASSO - Entrada */}
        <Card>
          <div className="p-6 space-y-6">
            {/* PASSO 1: Método de Entrada */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-6 h-6 bg-teal-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                  1
                </div>
                <h3 className="text-sm font-semibold text-gray-900">
                  Escolha o Método de Entrada
                </h3>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {inputMethods.map((method) => (
                  <button
                    key={method.id}
                    onClick={() => setInputMethod(method.id)}
                    className={`flex flex-col items-center gap-2 p-4 rounded-lg border-2 transition-all ${
                      inputMethod === method.id
                        ? "border-teal-500 bg-teal-50"
                        : "border-gray-200 hover:border-gray-300 bg-white"
                    }`}
                  >
                    <div
                      className={`${
                        inputMethod === method.id
                          ? "text-teal-600"
                          : "text-gray-600"
                      }`}
                    >
                      {method.icon}
                    </div>
                    <div className="text-center">
                      <p className="text-xs font-semibold text-gray-900">
                        {method.label}
                      </p>
                      <p className="text-[10px] text-gray-500 mt-0.5">
                        {method.description}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* PASSO 2: Campo de Entrada */}
            <div className="pt-6 border-t border-gray-200">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-6 h-6 bg-teal-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                  2
                </div>
                <h3 className="text-sm font-semibold text-gray-900">
                  {inputMethod === "text"
                    ? "Digite ou Cole seu Texto"
                    : inputMethod === "file"
                    ? "Envie seu Arquivo"
                    : "Cole a URL do Artigo"}
                </h3>
              </div>

              {inputMethod === "text" && (
                <>
                  <textarea
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    placeholder="Cole aqui o texto que você deseja resumir. Pode ser um artigo, documento, e-mail ou qualquer conteúdo de texto..."
                    rows={10}
                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 resize-none"
                  />
                  <div className="flex items-center justify-between mt-2">
                    <p className="text-xs text-gray-500">
                      {inputText.length} caracteres (mínimo 50)
                    </p>
                    {inputText.length > 0 && (
                      <button
                        onClick={() => setInputText("")}
                        className="text-xs text-teal-600 hover:text-teal-700 font-medium"
                      >
                        Limpar
                      </button>
                    )}
                  </div>
                </>
              )}

              {inputMethod === "file" && (
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                  <Upload className="w-12 h-12 mx-auto mb-3 text-gray-400" />
                  <p className="text-sm font-medium text-gray-900 mb-1">
                    Clique para enviar ou arraste o arquivo
                  </p>
                  <p className="text-xs text-gray-500">
                    PDF, DOCX, TXT até 10MB
                  </p>
                  <button className="mt-4 px-4 py-2 bg-teal-500 text-white rounded-lg text-sm font-medium hover:bg-teal-600 transition-colors">
                    Selecionar Arquivo
                  </button>
                </div>
              )}

              {inputMethod === "url" && (
                <div>
                  <input
                    type="url"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    placeholder="https://exemplo.com/artigo"
                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
                  />
                  <p className="text-xs text-gray-500 mt-2">
                    Cole o link de um artigo, blog ou página web
                  </p>
                </div>
              )}
            </div>

            {/* PASSO 3: Tamanho do Resumo */}
            <div className="pt-6 border-t border-gray-200">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-6 h-6 bg-teal-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                  3
                </div>
                <h3 className="text-sm font-semibold text-gray-900">
                  Selecione o Tamanho do Resumo
                </h3>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {summarySizes.map((size) => {
                  const colors = getColorClasses(size.color);
                  return (
                    <button
                      key={size.id}
                      onClick={() => setSummarySize(size.id)}
                      className={`flex flex-col items-center gap-2 p-4 rounded-lg border-2 transition-all text-center ${
                        summarySize === size.id
                          ? `${colors.border} ${colors.bg}`
                          : "border-gray-200 hover:border-gray-300 bg-white"
                      }`}
                    >
                      <div
                        className={`w-10 h-10 ${
                          summarySize === size.id ? colors.bg : "bg-gray-100"
                        } rounded-lg flex items-center justify-center`}
                      >
                        <div
                          className={
                            summarySize === size.id
                              ? colors.text
                              : "text-gray-600"
                          }
                        >
                          {size.icon}
                        </div>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-900 mb-0.5">
                          {size.label}
                        </p>
                        <p className="text-xs text-gray-600 mb-1">
                          {size.description}
                        </p>
                        <p className="text-[10px] text-gray-500">
                          {size.example}
                        </p>
                      </div>
                      {summarySize === size.id && (
                        <Check className="w-4 h-4 text-teal-600 absolute top-2 right-2" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Botão Gerar */}
            <div className="pt-6 border-t border-gray-200">
              <button
                onClick={handleGenerate}
                disabled={!canGenerate || isGenerating}
                className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-teal-500 text-white rounded-lg text-base font-semibold hover:bg-teal-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
              >
                {isGenerating ? (
                  <>
                    <RotateCw className="w-5 h-5 animate-spin" />
                    Gerando Resumo...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    Gerar Resumo
                  </>
                )}
              </button>
            </div>
          </div>
        </Card>

        {/* RESUMO GERADO - Parte Inferior */}
        {(summary || isGenerating) && (
          <Card>
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-base font-semibold text-gray-900">
                  Resumo Gerado
                </h3>
                {summary && (
                  <div className="flex gap-2">
                    <button
                      onClick={handleCopy}
                      className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4" />
                          Copiado!
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          Copiar
                        </>
                      )}
                    </button>
                    <button
                      onClick={handleDownload}
                      className="flex items-center gap-2 px-3 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
                    >
                      <Download className="w-4 h-4" />
                      Baixar
                    </button>
                  </div>
                )}
              </div>

              {/* Estado Vazio */}
              {!summary && !isGenerating && (
                <div className="flex flex-col items-center justify-center py-20 text-center border-2 border-dashed border-gray-200 rounded-lg">
                  <MessageSquare className="w-12 h-12 text-gray-300 mb-4" />
                  <p className="text-base font-medium text-gray-900 mb-2">
                    Nenhum resumo gerado ainda
                  </p>
                  <p className="text-sm text-gray-500 max-w-sm">
                    Insira seu texto e clique em "Gerar Resumo" para ver o
                    resultado aqui
                  </p>
                </div>
              )}

              {/* Loading */}
              {isGenerating && (
                <div className="space-y-4">
                  <div className="flex items-center gap-3 p-4 bg-teal-50 rounded-lg">
                    <RotateCw className="w-6 h-6 text-teal-600 animate-spin flex-shrink-0" />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-teal-900">
                        Analisando e resumindo seu texto...
                      </p>
                      <p className="text-xs text-teal-700">
                        Isso pode levar alguns segundos
                      </p>
                    </div>
                  </div>
                  <div className="space-y-3 animate-pulse">
                    <div className="h-4 bg-gray-200 rounded w-full" />
                    <div className="h-4 bg-gray-200 rounded w-5/6" />
                    <div className="h-4 bg-gray-200 rounded w-4/6" />
                    <div className="h-4 bg-gray-200 rounded w-full" />
                    <div className="h-4 bg-gray-200 rounded w-3/4" />
                  </div>
                </div>
              )}

              {/* Resumo */}
              {summary && !isGenerating && (
                <div>
                  <div className="prose prose-sm max-w-none">
                    <div className="text-sm text-gray-700 leading-relaxed whitespace-pre-line">
                      {summary}
                    </div>
                  </div>

                  {/* Informações */}
                  <div className="mt-6 pt-4 border-t border-gray-200">
                    <div className="flex items-center gap-4 text-xs text-gray-600">
                      <div className="flex items-center gap-1">
                        <FileText className="w-4 h-4" />
                        <span>
                          {summary.split(" ").length} palavras
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        <AlignLeft className="w-4 h-4" />
                        <span>
                          Tamanho:{" "}
                          {summarySizes.find((s) => s.id === summarySize)?.label}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </Card>
        )}

        {/* Dicas */}
        {!summary && !isGenerating && (
          <Card>
            <div className="p-6">
              <h4 className="text-sm font-semibold text-gray-900 mb-3">
                💡 Dicas para Melhores Resumos
              </h4>
              <ul className="space-y-2">
                <li className="text-xs text-gray-700 flex items-start gap-2">
                  <span className="text-teal-600 mt-0.5">•</span>
                  <span>
                    Textos mais longos geralmente produzem resumos mais
                    completos
                  </span>
                </li>
                <li className="text-xs text-gray-700 flex items-start gap-2">
                  <span className="text-teal-600 mt-0.5">•</span>
                  <span>
                    Use "Tópicos" para extrair pontos-chave rapidamente
                  </span>
                </li>
                <li className="text-xs text-gray-700 flex items-start gap-2">
                  <span className="text-teal-600 mt-0.5">•</span>
                  <span>
                    Escolha "Longo" para artigos técnicos ou acadêmicos
                  </span>
                </li>
                <li className="text-xs text-gray-700 flex items-start gap-2">
                  <span className="text-teal-600 mt-0.5">•</span>
                  <span>
                    "Curto" é ideal para resumos executivos e e-mails
                  </span>
                </li>
              </ul>
            </div>
          </Card>
        )}
      </div>
    </PageLayout>
  );
}