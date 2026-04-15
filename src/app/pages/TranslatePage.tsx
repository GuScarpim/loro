import { useState } from "react";
import { PageLayout, PageHeader, Card } from "../components/khon/PageLayout";
import {
  Languages,
  Copy,
  Edit3,
  Check,
  Loader2,
  X,
  RotateCcw,
  Sparkles,
  ChevronRight,
  ArrowLeftRight,
  Save,
  Clock,
  Globe,
  Briefcase,
  Crown,
  Smile,
  FileText,
  Volume2,
} from "lucide-react";

type TranslationStyle = "padrao" | "casual" | "divertida" | "corporativa" | "executiva";

const languages = [
  { code: "auto", name: "Detectar Idioma", flag: "🌐" },
  { code: "pt", name: "Português", flag: "🇧🇷" },
  { code: "en", name: "Inglês", flag: "🇺🇸" },
  { code: "es", name: "Espanhol", flag: "🇪🇸" },
  { code: "fr", name: "Francês", flag: "🇫🇷" },
  { code: "de", name: "Alemão", flag: "🇩🇪" },
  { code: "it", name: "Italiano", flag: "🇮🇹" },
  { code: "ja", name: "Japonês", flag: "🇯🇵" },
  { code: "zh", name: "Chinês", flag: "🇨🇳" },
  { code: "ko", name: "Coreano", flag: "🇰🇷" },
  { code: "ru", name: "Russo", flag: "🇷🇺" },
  { code: "ar", name: "Árabe", flag: "🇸🇦" },
  { code: "hi", name: "Hindi", flag: "🇮🇳" },
];

export function TranslatePage() {
  const [sourceText, setSourceText] = useState("");
  const [sourceLang, setSourceLang] = useState("auto");
  const [targetLang, setTargetLang] = useState("en");
  const [translationStyle, setTranslationStyle] = useState<TranslationStyle>("padrao");
  const [isTranslating, setIsTranslating] = useState(false);
  const [translation, setTranslation] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [editedTranslation, setEditedTranslation] = useState("");
  const [showCopied, setShowCopied] = useState(false);
  const [characterCount, setCharacterCount] = useState(0);
  const [detectedLang, setDetectedLang] = useState<string | null>(null);

  const styleOptions = [
    {
      id: "padrao" as TranslationStyle,
      title: "Padrão/Literal",
      description: "Tradução direta mantendo estrutura original",
      icon: <FileText className="w-5 h-5" />,
      color: "text-gray-600",
    },
    {
      id: "casual" as TranslationStyle,
      title: "Casual",
      description: "Linguagem informal e coloquial",
      icon: <Smile className="w-5 h-5" />,
      color: "text-blue-600",
    },
    {
      id: "divertida" as TranslationStyle,
      title: "Divertida",
      description: "Tom leve com humor e descontração",
      icon: <Sparkles className="w-5 h-5" />,
      color: "text-purple-600",
    },
    {
      id: "corporativa" as TranslationStyle,
      title: "Corporativa",
      description: "Profissional, formal e clara",
      icon: <Briefcase className="w-5 h-5" />,
      color: "text-teal-600",
    },
    {
      id: "executiva" as TranslationStyle,
      title: "Executiva",
      description: "Sofisticada e polida para alta gerência",
      icon: <Crown className="w-5 h-5" />,
      color: "text-amber-600",
    },
  ];

  const handleTextChange = (text: string) => {
    setSourceText(text);
    setCharacterCount(text.length);
  };

  const handleSwapLanguages = () => {
    if (sourceLang !== "auto") {
      const temp = sourceLang;
      setSourceLang(targetLang);
      setTargetLang(temp);
      // Trocar também os textos
      if (translation) {
        setSourceText(translation);
        setTranslation(sourceText);
      }
    }
  };

  const handleTranslate = () => {
    setIsTranslating(true);
    
    // Simulação de detecção de idioma
    if (sourceLang === "auto") {
      setTimeout(() => {
        setDetectedLang("pt");
      }, 500);
    }
    
    // Simulação de tradução
    setTimeout(() => {
      const mockTranslation = generateMockTranslation(translationStyle);
      setTranslation(mockTranslation);
      setEditedTranslation(mockTranslation);
      setIsTranslating(false);
    }, 2500);
  };

  const generateMockTranslation = (style: TranslationStyle): string => {
    const translations = {
      padrao: "This document presents the main concepts of artificial intelligence applied to the corporate environment, highlighting use cases in process automation and data analysis.",
      casual: "Hey! This doc talks about AI stuff in companies, you know? It shows how to automate things and analyze data. Pretty cool!",
      divertida: "Guess what? This awesome document is all about AI magic in the business world! 🎉 It's packed with cool ways to automate boring stuff and dig into data like a pro. Fun times ahead!",
      corporativa: "This document provides a comprehensive overview of artificial intelligence applications in corporate environments. It addresses key use cases including process automation and data analytics, presenting strategic insights for organizational implementation.",
      executiva: "This document delivers a strategic analysis of artificial intelligence integration within enterprise ecosystems. It examines mission-critical use cases, emphasizing operational excellence through intelligent automation and advanced analytics, while addressing implementation frameworks for executive decision-making."
    };
    return translations[style];
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(isEditing ? editedTranslation : translation);
    setShowCopied(true);
    setTimeout(() => setShowCopied(false), 2000);
  };

  const handleSave = () => {
    console.log("Salvando tradução no histórico...");
    // Implementar lógica de salvar
  };

  const canTranslate = () => {
    return sourceText.trim().length > 0 && targetLang !== "";
  };

  const getLanguageName = (code: string) => {
    return languages.find(l => l.code === code)?.name || code;
  };

  const getLanguageFlag = (code: string) => {
    return languages.find(l => l.code === code)?.flag || "🌐";
  };

  return (
    <PageLayout maxWidth="full">
      {/* Header */}
      <div className="mb-8">
        <PageHeader
          title="Traduzir"
          subtitle="Traduza textos com diferentes estilos e tons para qualquer idioma"
        />
      </div>

      {/* Layout Vertical */}
      <div className="max-w-6xl mx-auto space-y-6">
        {/* SEÇÃO 1: Entrada e Seleção de Idiomas */}
        <Card>
          <div className="p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-teal-500 rounded-lg flex items-center justify-center">
                <Languages className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-gray-900">
                  Traduzir Texto
                </h2>
                <p className="text-sm text-gray-600">Configure os idiomas e insira seu texto</p>
              </div>
            </div>

            {/* Etapa 1: Seleção de Idiomas + Entrada de Texto */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-6 h-6 bg-teal-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                  1
                </div>
                <h3 className="text-sm font-semibold text-gray-900">
                  Configure os Idiomas e Digite seu Texto
                </h3>
              </div>

              {/* Seletores de Idioma */}
              <div className="grid grid-cols-1 md:grid-cols-[1fr,auto,1fr] gap-4 items-start mb-4">
                {/* Idioma de Origem */}
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-2">
                    De
                  </label>
                  <select
                    value={sourceLang}
                    onChange={(e) => setSourceLang(e.target.value)}
                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 appearance-none cursor-pointer"
                  >
                    {languages.map((lang) => (
                      <option key={lang.code} value={lang.code}>
                        {lang.flag} {lang.name}
                      </option>
                    ))}
                  </select>
                  {detectedLang && sourceLang === "auto" && (
                    <p className="mt-2 text-xs text-teal-600 flex items-center gap-1">
                      <Check className="w-3 h-3" />
                      Idioma detectado: {getLanguageName(detectedLang)}
                    </p>
                  )}
                </div>

                {/* Botão de Trocar */}
                <div className="flex justify-center pt-6">
                  <button
                    onClick={handleSwapLanguages}
                    disabled={sourceLang === "auto"}
                    className="p-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    title="Trocar idiomas"
                  >
                    <ArrowLeftRight className="w-5 h-5" />
                  </button>
                </div>

                {/* Idioma de Destino */}
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-2">
                    Para
                  </label>
                  <select
                    value={targetLang}
                    onChange={(e) => setTargetLang(e.target.value)}
                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 appearance-none cursor-pointer"
                  >
                    {languages.filter(l => l.code !== "auto").map((lang) => (
                      <option key={lang.code} value={lang.code}>
                        {lang.flag} {lang.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Entrada de Texto */}
              <textarea
                value={sourceText}
                onChange={(e) => handleTextChange(e.target.value)}
                placeholder={`Digite o texto em ${getLanguageName(sourceLang === "auto" ? "pt" : sourceLang)}...`}
                rows={8}
                className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 resize-none"
              />
              <div className="flex items-center justify-between mt-2">
                <p className="text-xs text-gray-500">
                  {characterCount.toLocaleString()} caracteres
                </p>
                {sourceText && (
                  <button
                    onClick={() => {
                      setSourceText("");
                      setCharacterCount(0);
                    }}
                    className="text-xs text-gray-500 hover:text-gray-700"
                  >
                    Limpar
                  </button>
                )}
              </div>
            </div>
          </div>
        </Card>

        {/* SEÇÃO 2: Seleção de Estilo */}
        <Card>
          <div className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-6 h-6 bg-teal-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                2
              </div>
              <div>
                <h2 className="text-base font-semibold text-gray-900">
                  Personalize sua Tradução
                </h2>
                <p className="text-xs text-gray-600">Escolha o estilo e tom da tradução</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3">
              {styleOptions.map((option) => (
                <button
                  key={option.id}
                  onClick={() => setTranslationStyle(option.id)}
                  className={`flex flex-col items-center gap-2 p-4 rounded-lg border-2 transition-all text-center ${
                    translationStyle === option.id
                      ? "border-teal-500 bg-teal-50"
                      : "border-gray-200 hover:border-gray-300 bg-white"
                  }`}
                >
                  <div className={`${option.color} ${translationStyle === option.id ? "opacity-100" : "opacity-70"}`}>
                    {option.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-center gap-1 mb-1">
                      <span className="text-xs font-semibold text-gray-900">
                        {option.title}
                      </span>
                      {translationStyle === option.id && (
                        <Check className="w-3 h-3 text-teal-600" />
                      )}
                    </div>
                    <p className="text-[10px] text-gray-600 leading-tight">{option.description}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </Card>

        {/* Botão Traduzir */}
        <button
          onClick={handleTranslate}
          disabled={!canTranslate() || isTranslating}
          className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-teal-500 text-white rounded-lg text-base font-semibold hover:bg-teal-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
        >
          {isTranslating ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Traduzindo...
            </>
          ) : (
            <>
              <Languages className="w-5 h-5" />
              Traduzir
            </>
          )}
        </button>

        {/* SEÇÃO 3: Resultado da Tradução */}
        <Card>
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-teal-500 rounded-lg flex items-center justify-center">
                  <Globe className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">
                    {translation ? "Tradução Concluída!" : "Tradução"}
                  </h2>
                  <p className="text-sm text-gray-600">
                    {translation 
                      ? `${getLanguageFlag(sourceLang === "auto" ? detectedLang || "pt" : sourceLang)} ${getLanguageName(sourceLang === "auto" ? detectedLang || "pt" : sourceLang)} → ${getLanguageFlag(targetLang)} ${getLanguageName(targetLang)}`
                      : "O resultado aparecerá aqui"
                    }
                  </p>
                </div>
              </div>
              {translation && !isTranslating && (
                <button
                  onClick={handleTranslate}
                  className="flex items-center gap-2 px-3 py-2 text-teal-600 hover:bg-teal-50 rounded-lg text-sm font-medium transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                  Retraduzir
                </button>
              )}
            </div>

            {/* Indicador de Progresso */}
            {isTranslating && (
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-4 bg-teal-50 rounded-lg">
                  <Loader2 className="w-5 h-5 text-teal-600 animate-spin flex-shrink-0" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-teal-900">
                      Traduzindo seu texto...
                    </p>
                    <p className="text-xs text-teal-700">
                      Aplicando estilo "{styleOptions.find(s => s.id === translationStyle)?.title}"
                    </p>
                  </div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                  <div className="bg-teal-500 h-2 rounded-full animate-pulse" style={{ width: "60%" }} />
                </div>
              </div>
            )}

            {/* Área de Exibição da Tradução */}
            {!isTranslating && translation && (
              <div>
                {isEditing ? (
                  <textarea
                    value={editedTranslation}
                    onChange={(e) => setEditedTranslation(e.target.value)}
                    rows={8}
                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 resize-none"
                  />
                ) : (
                  <div className="p-4 bg-gray-50 rounded-lg border border-gray-200 min-h-[200px]">
                    <p className="text-sm text-gray-800 leading-relaxed">
                      {translation}
                    </p>
                  </div>
                )}

                {/* Badge de Estilo Aplicado + Ouvir */}
                <div className="mt-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-500">Estilo aplicado:</span>
                    <span className="px-2 py-1 bg-teal-100 text-teal-700 text-xs font-medium rounded">
                      {styleOptions.find(s => s.id === translationStyle)?.title}
                    </span>
                  </div>
                  <button
                    onClick={() => {
                      // Implementar text-to-speech
                      const utterance = new SpeechSynthesisUtterance(translation);
                      utterance.lang = targetLang;
                      window.speechSynthesis.speak(utterance);
                    }}
                    className="flex items-center gap-2 px-3 py-1.5 bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 rounded-lg text-xs font-medium transition-colors"
                    title="Ouvir tradução"
                  >
                    <Volume2 className="w-4 h-4" />
                    Ouvir
                  </button>
                </div>

                {/* Botões de Ação */}
                <div className="mt-6 space-y-3">
                  {isEditing ? (
                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          setTranslation(editedTranslation);
                          setIsEditing(false);
                        }}
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-teal-500 text-white rounded-lg text-sm font-medium hover:bg-teal-600 transition-colors"
                      >
                        <Check className="w-4 h-4" />
                        Salvar Edições
                      </button>
                      <button
                        onClick={() => {
                          setEditedTranslation(translation);
                          setIsEditing(false);
                        }}
                        className="flex items-center justify-center gap-2 px-4 py-2.5 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors"
                      >
                        <X className="w-4 h-4" />
                        Cancelar
                      </button>
                    </div>
                  ) : (
                    <>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                        <button
                          onClick={handleCopy}
                          className="flex items-center justify-center gap-2 px-4 py-2.5 bg-teal-500 text-white rounded-lg text-sm font-medium hover:bg-teal-600 transition-colors"
                        >
                          {showCopied ? (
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
                          onClick={() => setIsEditing(true)}
                          className="flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
                        >
                          <Edit3 className="w-4 h-4" />
                          Editar
                        </button>
                        <button
                          onClick={handleSave}
                          className="flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
                        >
                          <Save className="w-4 h-4" />
                          Salvar no Histórico
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </div>
            )}

            {/* Estado Vazio */}
            {!translation && !isTranslating && (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                  <Languages className="w-8 h-8 text-gray-400" />
                </div>
                <p className="text-sm font-medium text-gray-900 mb-1">
                  Nenhuma tradução gerada ainda
                </p>
                <p className="text-xs text-gray-500">
                  Insira seu texto e clique em "Traduzir"
                </p>
              </div>
            )}
          </div>
        </Card>

        {/* Histórico Recente (quando há tradução) */}
        {translation && (
          <Card>
            <div className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <Clock className="w-5 h-5 text-teal-600" />
                <h3 className="text-sm font-semibold text-gray-900">
                  Histórico de Traduções
                </h3>
              </div>
              <div className="space-y-2">
                <div className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-medium text-gray-700">
                      {getLanguageFlag("pt")} Português → {getLanguageFlag("en")} Inglês
                    </span>
                    <span className="text-xs text-gray-500">Há 2 min</span>
                  </div>
                  <p className="text-xs text-gray-600 truncate">
                    Este documento apresenta os principais conceitos...
                  </p>
                  <span className="text-[10px] text-teal-600 font-medium">Corporativa</span>
                </div>
                <div className="p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-medium text-gray-700">
                      {getLanguageFlag("en")} Inglês → {getLanguageFlag("es")} Espanhol
                    </span>
                    <span className="text-xs text-gray-500">Há 15 min</span>
                  </div>
                  <p className="text-xs text-gray-600 truncate">
                    Hello everyone! How are you doing today?
                  </p>
                  <span className="text-[10px] text-purple-600 font-medium">Divertida</span>
                </div>
              </div>
            </div>
          </Card>
        )}

        {/* Dicas */}
        {translation && (
          <Card>
            <div className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-5 h-5 text-teal-600" />
                <h3 className="text-sm font-semibold text-gray-900">
                  Dicas para Melhores Traduções
                </h3>
              </div>
              <ul className="space-y-2">
                <li className="flex items-start gap-2 text-xs text-gray-600">
                  <ChevronRight className="w-4 h-4 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span>Use "Casual" para conversas informais e redes sociais</span>
                </li>
                <li className="flex items-start gap-2 text-xs text-gray-600">
                  <ChevronRight className="w-4 h-4 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span>Escolha "Corporativa" para e-mails e documentos profissionais</span>
                </li>
                <li className="flex items-start gap-2 text-xs text-gray-600">
                  <ChevronRight className="w-4 h-4 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span>"Executiva" é ideal para apresentações e relatórios estratégicos</span>
                </li>
                <li className="flex items-start gap-2 text-xs text-gray-600">
                  <ChevronRight className="w-4 h-4 text-teal-600 flex-shrink-0 mt-0.5" />
                  <span>Você pode editar a tradução antes de salvar ou copiar</span>
                </li>
              </ul>
            </div>
          </Card>
        )}
      </div>
    </PageLayout>
  );
}