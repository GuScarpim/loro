import { useState } from "react";
import { PageLayout, PageHeader, Card } from "../components/khon/PageLayout";
import {
  Presentation,
  Sparkles,
  Loader2,
  ChevronLeft,
  ChevronRight,
  Download,
  Edit3,
  Image as ImageIcon,
  BarChart3,
  Shapes,
  Plus,
  Trash2,
  Check,
  FileDown,
  Share2,
  Eye,
  RotateCcw,
  Palette,
  Type,
  Layout,
} from "lucide-react";

type PresentationStyle = "minimalista" | "corporativo" | "criativo" | "tech" | "classico";
type LanguageTone = "formal" | "casual" | "informativo" | "persuasivo";
type PresentationGoal = "informar" | "persuadir" | "educar" | "inspirar" | "vender";

export function SlideCreatorPage() {
  const [topic, setTopic] = useState("");
  const [goal, setGoal] = useState<PresentationGoal>("informar");
  const [audience, setAudience] = useState("");
  const [keywords, setKeywords] = useState("");
  const [slideCount, setSlideCount] = useState(10);
  const [visualStyle, setVisualStyle] = useState<PresentationStyle>("corporativo");
  const [languageTone, setLanguageTone] = useState<LanguageTone>("formal");
  const [includeImages, setIncludeImages] = useState(true);
  const [includeIcons, setIncludeIcons] = useState(true);
  const [includeCharts, setIncludeCharts] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [presentation, setPresentation] = useState<any>(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  const goalOptions = [
    { id: "informar" as PresentationGoal, label: "Informar", icon: "📊" },
    { id: "persuadir" as PresentationGoal, label: "Persuadir", icon: "🎯" },
    { id: "educar" as PresentationGoal, label: "Educar", icon: "🎓" },
    { id: "inspirar" as PresentationGoal, label: "Inspirar", icon: "✨" },
    { id: "vender" as PresentationGoal, label: "Vender", icon: "💼" },
  ];

  const styleOptions = [
    {
      id: "minimalista" as PresentationStyle,
      title: "Minimalista",
      description: "Clean e espaçado",
      gradient: "bg-gradient-to-br from-gray-100 to-gray-200",
      imageUrl: "https://images.unsplash.com/photo-1546938576-6e6a64f317cc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwd29ya3NwYWNlJTIwY2xlYW4lMjB3aGl0ZXxlbnwxfHx8fDE3NzExMTk4MzZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      id: "corporativo" as PresentationStyle,
      title: "Corporativo",
      description: "Profissional e formal",
      gradient: "bg-gradient-to-br from-blue-500 to-indigo-600",
      imageUrl: "https://images.unsplash.com/photo-1758518726869-01aff69a56e3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3Jwb3JhdGUlMjBidXNpbmVzcyUyMG9mZmljZSUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NzExMTk4Mzd8MA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      id: "criativo" as PresentationStyle,
      title: "Criativo",
      description: "Colorido e vibrante",
      gradient: "bg-gradient-to-br from-purple-500 to-pink-500",
      imageUrl: "https://images.unsplash.com/photo-1730139333396-7398c8dcb825?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMGNvbG9yZnVsJTIwZGVzaWduJTIwdmlicmFudHxlbnwxfHx8fDE3NzExMTk4Mzd8MA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      id: "tech" as PresentationStyle,
      title: "Tech",
      description: "Moderno e futurista",
      gradient: "bg-gradient-to-br from-cyan-500 to-teal-600",
      imageUrl: "https://images.unsplash.com/photo-1760433116983-76021bd32307?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwbW9kZXJuJTIwZnV0dXJpc3RpYyUyMGNpcmN1aXR8ZW58MXx8fHwxNzcxMTE5ODM3fDA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      id: "classico" as PresentationStyle,
      title: "Clássico",
      description: "Elegante e atemporal",
      gradient: "bg-gradient-to-br from-amber-600 to-orange-700",
      imageUrl: "https://images.unsplash.com/photo-1666027891642-def4b1df549f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjbGFzc2ljJTIwZWxlZ2FudCUyMGFyY2hpdGVjdHVyZSUyMG1hcmJsZXxlbnwxfHx8fDE3NzExMTk4Mzh8MA&ixlib=rb-4.1.0&q=80&w=1080",
    },
  ];

  const toneOptions = [
    { id: "formal" as LanguageTone, title: "Formal", description: "Profissional e objetiva", icon: <Type className="w-5 h-5" /> },
    { id: "casual" as LanguageTone, title: "Casual", description: "Relaxada e amigável", icon: <Sparkles className="w-5 h-5" /> },
    { id: "informativo" as LanguageTone, title: "Informativo", description: "Focado em dados e fatos", icon: <BarChart3 className="w-5 h-5" /> },
    { id: "persuasivo" as LanguageTone, title: "Persuasivo", description: "Visa convencer o público", icon: <Presentation className="w-5 h-5" /> },
  ];

  const handleGenerate = () => {
    setIsGenerating(true);
    
    setTimeout(() => {
      // Mock de apresentação gerada
      const mockPresentation = {
        title: topic || "Nova Apresentação",
        slides: Array.from({ length: slideCount }, (_, i) => ({
          id: i + 1,
          title: i === 0 ? topic : `Slide ${i + 1}`,
          content: i === 0 
            ? `Apresentação gerada com IA\nEstilo: ${visualStyle}\nTom: ${languageTone}`
            : `• Ponto principal ${i}\n• Detalhes relevantes\n• Conclusão do tópico`,
          hasImage: includeImages,
          hasIcon: includeIcons && i % 2 === 0,
          hasChart: includeCharts && i % 3 === 0,
        }))
      };
      
      setPresentation(mockPresentation);
      setCurrentSlide(0);
      setIsGenerating(false);
    }, 3000);
  };

  const canGenerate = () => {
    return topic.trim().length > 0;
  };

  const handleExport = (format: "pdf" | "pptx" | "link") => {
    console.log(`Exportando como ${format.toUpperCase()}...`);
  };

  return (
    <PageLayout maxWidth="full">
      {/* Header */}
      <div className="mb-8">
        <PageHeader
          title="Criador de Slides"
          subtitle="Crie apresentações profissionais com IA em minutos"
        />
      </div>

      <div className="max-w-6xl mx-auto space-y-6">
        {/* SEÇÃO 1: Informações Essenciais */}
        <Card>
          <div className="p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-teal-500 rounded-lg flex items-center justify-center">
                <Presentation className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-gray-900">
                  Defina sua Apresentação
                </h2>
                <p className="text-sm text-gray-600">Configure o tema e objetivo da sua apresentação</p>
              </div>
            </div>

            <div className="space-y-4">
              {/* Tema Principal */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Tema ou Tópico Principal *
                </label>
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="Ex: Estratégias de Marketing Digital para 2024"
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
                />
              </div>

              {/* Objetivo */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-3">
                  Objetivo da Apresentação
                </label>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
                  {goalOptions.map((option) => (
                    <button
                      key={option.id}
                      onClick={() => setGoal(option.id)}
                      className={`flex flex-col items-center gap-2 p-3 rounded-lg border-2 transition-all ${
                        goal === option.id
                          ? "border-teal-500 bg-teal-50"
                          : "border-gray-200 hover:border-gray-300 bg-white"
                      }`}
                    >
                      <span className="text-2xl">{option.icon}</span>
                      <span className="text-xs font-medium text-gray-900">{option.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Público-Alvo */}
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Público-Alvo
                  </label>
                  <input
                    type="text"
                    value={audience}
                    onChange={(e) => setAudience(e.target.value)}
                    placeholder="Ex: Executivos de TI, Desenvolvedores..."
                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
                  />
                </div>

                {/* Palavras-chave */}
                <div>
                  <label className="block text-sm font-semibold text-gray-900 mb-2">
                    Palavras-chave (opcional)
                  </label>
                  <input
                    type="text"
                    value={keywords}
                    onChange={(e) => setKeywords(e.target.value)}
                    placeholder="Ex: SEO, Redes Sociais, Analytics..."
                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
                  />
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* SEÇÃO 2: Estrutura e Estilo */}
        <Card>
          <div className="p-6">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-teal-500 rounded-lg flex items-center justify-center">
                <Palette className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-gray-900">
                  Personalize a Estrutura e o Visual
                </h2>
                <p className="text-sm text-gray-600">Configure quantidade, estilo e elementos visuais</p>
              </div>
            </div>

            <div className="space-y-6">
              {/* Quantidade de Slides */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-3">
                  Quantidade de Slides: {slideCount}
                </label>
                <div className="flex items-center gap-4">
                  <input
                    type="range"
                    min="5"
                    max="30"
                    step="5"
                    value={slideCount}
                    onChange={(e) => setSlideCount(Number(e.target.value))}
                    className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-teal-500"
                  />
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setSlideCount(Math.max(5, slideCount - 5))}
                      className="p-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <span className="w-12 text-center text-sm font-semibold text-gray-900">{slideCount}</span>
                    <button
                      onClick={() => setSlideCount(Math.min(30, slideCount + 5))}
                      className="p-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <p className="text-xs text-gray-500 mt-2">Recomendado: 10-15 slides para apresentações padrão</p>
              </div>

              {/* Estilo Visual */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-3">
                  Estilo Visual
                </label>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                  {styleOptions.map((option) => (
                    <button
                      key={option.id}
                      onClick={() => setVisualStyle(option.id)}
                      className={`relative overflow-hidden rounded-lg border-2 transition-all ${
                        visualStyle === option.id
                          ? "border-teal-500 ring-2 ring-teal-200"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <div className="h-24 relative overflow-hidden">
                        <img 
                          src={option.imageUrl} 
                          alt={option.title}
                          className="w-full h-full object-cover"
                        />
                        <div className={`absolute inset-0 ${option.gradient} opacity-40`} />
                      </div>
                      <div className="p-2 bg-white">
                        <p className="text-xs font-semibold text-gray-900 mb-0.5">{option.title}</p>
                        <p className="text-[10px] text-gray-600">{option.description}</p>
                      </div>
                      {visualStyle === option.id && (
                        <div className="absolute top-2 right-2 w-5 h-5 bg-teal-500 rounded-full flex items-center justify-center">
                          <Check className="w-3 h-3 text-white" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Tom da Linguagem */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-3">
                  Tom da Linguagem
                </label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {toneOptions.map((option) => (
                    <button
                      key={option.id}
                      onClick={() => setLanguageTone(option.id)}
                      className={`flex items-start gap-3 p-3 rounded-lg border-2 transition-all text-left ${
                        languageTone === option.id
                          ? "border-teal-500 bg-teal-50"
                          : "border-gray-200 hover:border-gray-300 bg-white"
                      }`}
                    >
                      <div className="text-teal-600 mt-0.5">{option.icon}</div>
                      <div className="flex-1">
                        <p className="text-xs font-semibold text-gray-900 mb-0.5">{option.title}</p>
                        <p className="text-[10px] text-gray-600">{option.description}</p>
                      </div>
                      {languageTone === option.id && (
                        <Check className="w-4 h-4 text-teal-600 flex-shrink-0" />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Elementos Visuais */}
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-3">
                  Incluir Elementos Visuais
                </label>
                <div className="space-y-2">
                  <label className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors">
                    <input
                      type="checkbox"
                      checked={includeImages}
                      onChange={(e) => setIncludeImages(e.target.checked)}
                      className="w-4 h-4 text-teal-600 border-gray-300 rounded focus:ring-teal-500"
                    />
                    <ImageIcon className="w-5 h-5 text-gray-600" />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">Imagens Relevantes</p>
                      <p className="text-xs text-gray-500">Adiciona imagens automaticamente aos slides</p>
                    </div>
                  </label>
                  <label className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors">
                    <input
                      type="checkbox"
                      checked={includeIcons}
                      onChange={(e) => setIncludeIcons(e.target.checked)}
                      className="w-4 h-4 text-teal-600 border-gray-300 rounded focus:ring-teal-500"
                    />
                    <Shapes className="w-5 h-5 text-gray-600" />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">Ícones</p>
                      <p className="text-xs text-gray-500">Utiliza ícones para destacar pontos importantes</p>
                    </div>
                  </label>
                  <label className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors">
                    <input
                      type="checkbox"
                      checked={includeCharts}
                      onChange={(e) => setIncludeCharts(e.target.checked)}
                      className="w-4 h-4 text-teal-600 border-gray-300 rounded focus:ring-teal-500"
                    />
                    <BarChart3 className="w-5 h-5 text-gray-600" />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">Gráficos Simples</p>
                      <p className="text-xs text-gray-500">Gera gráficos quando aplicável ao conteúdo</p>
                    </div>
                  </label>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Botão Gerar */}
        <button
          onClick={handleGenerate}
          disabled={!canGenerate() || isGenerating}
          className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-teal-500 text-white rounded-lg text-base font-semibold hover:bg-teal-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
        >
          {isGenerating ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Gerando Apresentação...
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5" />
              Gerar Apresentação
            </>
          )}
        </button>

        {/* SEÇÃO 3: Resultado */}
        {(presentation || isGenerating) && (
          <Card>
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-teal-500 rounded-lg flex items-center justify-center">
                    <Eye className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900">
                      {presentation ? "Sua Apresentação Gerada!" : "Gerando..."}
                    </h2>
                    <p className="text-sm text-gray-600">
                      {presentation ? `${presentation.slides.length} slides criados` : "Aguarde enquanto geramos sua apresentação"}
                    </p>
                  </div>
                </div>
                {presentation && (
                  <button
                    onClick={handleGenerate}
                    className="flex items-center gap-2 px-3 py-2 text-teal-600 hover:bg-teal-50 rounded-lg text-sm font-medium transition-colors"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Regenerar
                  </button>
                )}
              </div>

              {/* Indicador de Progresso */}
              {isGenerating && (
                <div className="space-y-4">
                  <div className="flex items-center gap-3 p-4 bg-teal-50 rounded-lg">
                    <Loader2 className="w-5 h-5 text-teal-600 animate-spin flex-shrink-0" />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-teal-900">
                        Criando sua apresentação...
                      </p>
                      <p className="text-xs text-teal-700">
                        Gerando {slideCount} slides com estilo {styleOptions.find(s => s.id === visualStyle)?.title}
                      </p>
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                    <div className="bg-teal-500 h-2 rounded-full animate-pulse" style={{ width: "70%" }} />
                  </div>
                </div>
              )}

              {/* Visualização de Slides */}
              {!isGenerating && presentation && (
                <div>
                  {/* Slide Preview */}
                  <div className={`relative ${styleOptions.find(s => s.id === visualStyle)?.gradient} rounded-lg overflow-hidden aspect-video mb-4`}>
                    <div className="absolute inset-0 bg-black/10" />
                    <div className="relative h-full flex flex-col items-center justify-center p-12 text-white">
                      <h2 className="text-3xl font-bold mb-4 text-center">
                        {presentation.slides[currentSlide].title}
                      </h2>
                      <div className="text-lg whitespace-pre-line text-center">
                        {presentation.slides[currentSlide].content}
                      </div>
                      {presentation.slides[currentSlide].hasImage && (
                        <div className="absolute bottom-4 right-4">
                          <ImageIcon className="w-8 h-8 opacity-50" />
                        </div>
                      )}
                    </div>
                    <div className="absolute top-4 right-4 bg-white/90 px-3 py-1 rounded-full text-sm font-medium text-gray-900">
                      {currentSlide + 1} / {presentation.slides.length}
                    </div>
                  </div>

                  {/* Navegação */}
                  <div className="flex items-center justify-center gap-4 mb-6">
                    <button
                      onClick={() => setCurrentSlide(Math.max(0, currentSlide - 1))}
                      disabled={currentSlide === 0}
                      className="p-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <span className="text-sm font-medium text-gray-600">
                      Slide {currentSlide + 1} de {presentation.slides.length}
                    </span>
                    <button
                      onClick={() => setCurrentSlide(Math.min(presentation.slides.length - 1, currentSlide + 1))}
                      disabled={currentSlide === presentation.slides.length - 1}
                      className="p-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>

                  {/* Miniaturas */}
                  <div className="mb-6">
                    <p className="text-xs font-semibold text-gray-700 mb-3">Todos os Slides</p>
                    <div className="grid grid-cols-5 md:grid-cols-10 gap-2">
                      {presentation.slides.map((slide: any, idx: number) => (
                        <button
                          key={slide.id}
                          onClick={() => setCurrentSlide(idx)}
                          className={`aspect-video rounded border-2 transition-all ${
                            currentSlide === idx
                              ? "border-teal-500 ring-2 ring-teal-200"
                              : "border-gray-200 hover:border-gray-300"
                          } ${styleOptions.find(s => s.id === visualStyle)?.gradient} relative overflow-hidden`}
                        >
                          <div className="absolute inset-0 bg-black/20" />
                          <div className="absolute bottom-1 left-1 text-white text-[10px] font-bold bg-black/50 px-1 rounded">
                            {idx + 1}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Ações */}
                  <div className="space-y-3">
                    <div className="flex gap-2">
                      <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-teal-500 text-white rounded-lg text-sm font-medium hover:bg-teal-600 transition-colors">
                        <Edit3 className="w-4 h-4" />
                        Editar Slide
                      </button>
                      <button className="flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
                        <Plus className="w-4 h-4" />
                        Adicionar
                      </button>
                      <button className="flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-gray-300 text-red-600 rounded-lg text-sm font-medium hover:bg-red-50 transition-colors">
                        <Trash2 className="w-4 h-4" />
                        Excluir
                      </button>
                    </div>

                    <div>
                      <p className="text-xs font-semibold text-gray-700 mb-2">Exportar apresentação:</p>
                      <div className="grid grid-cols-3 gap-2">
                        <button
                          onClick={() => handleExport("pdf")}
                          className="flex items-center justify-center gap-2 px-3 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg text-xs font-medium hover:bg-gray-50 transition-colors"
                        >
                          <FileDown className="w-4 h-4" />
                          PDF
                        </button>
                        <button
                          onClick={() => handleExport("pptx")}
                          className="flex items-center justify-center gap-2 px-3 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg text-xs font-medium hover:bg-gray-50 transition-colors"
                        >
                          <Download className="w-4 h-4" />
                          PPTX
                        </button>
                        <button
                          onClick={() => handleExport("link")}
                          className="flex items-center justify-center gap-2 px-3 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg text-xs font-medium hover:bg-gray-50 transition-colors"
                        >
                          <Share2 className="w-4 h-4" />
                          Link
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </Card>
        )}
      </div>
    </PageLayout>
  );
}