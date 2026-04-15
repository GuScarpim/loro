import { useState } from "react";
import { PageLayout, PageHeader, Card } from "../components/khon/PageLayout";
import {
  ImagePlus,
  Video,
  Sparkles,
  Loader2,
  Download,
  Share2,
  Image as ImageIcon,
  Play,
  Check,
  Heart,
  Maximize2,
  Cpu,
  ChevronRight,
} from "lucide-react";

type ContentType = "image" | "video";
type ImageStyle = "realista" | "artistico" | "anime" | "3d" | "ilustracao";
type AspectRatio = "1:1" | "16:9" | "9:16" | "4:3";
type AIModel = "dalle3" | "midjourney" | "stable-diffusion" | "runway" | "pika";

export function ImageVideoCreatorPage() {
  const [contentType, setContentType] = useState<ContentType>("image");
  const [aiModel, setAIModel] = useState<AIModel>("dalle3");
  const [prompt, setPrompt] = useState("");
  const [negativePrompt, setNegativePrompt] = useState("");
  const [imageStyle, setImageStyle] = useState<ImageStyle>("realista");
  const [aspectRatio, setAspectRatio] = useState<AspectRatio>("1:1");
  const [videoDuration, setVideoDuration] = useState(5);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedContent, setGeneratedContent] = useState<any[]>([]);
  const [selectedContent, setSelectedContent] = useState<number | null>(null);
  const [showFinalPrompt, setShowFinalPrompt] = useState(false);
  const [editableFinalPrompt, setEditableFinalPrompt] = useState("");

  const imageModels = [
    { id: "dalle3" as AIModel, name: "DALL-E 3", description: "OpenAI - Alta qualidade", icon: "🎨" },
    { id: "midjourney" as AIModel, name: "Midjourney", description: "Artístico e detalhado", icon: "🖼️" },
    { id: "stable-diffusion" as AIModel, name: "Stable Diffusion", description: "Código aberto e versátil", icon: "⚡" },
  ];

  const videoModels = [
    { id: "runway" as AIModel, name: "Runway Gen-2", description: "Vídeos realistas e cinematográficos", icon: "🎬" },
    { id: "pika" as AIModel, name: "Pika Labs", description: "Animações criativas", icon: "🎞️" },
  ];

  const imageStyleOptions = [
    {
      id: "realista" as ImageStyle,
      title: "Realista",
      description: "Fotorealista e detalhado",
      preview: "https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?w=400",
    },
    {
      id: "artistico" as ImageStyle,
      title: "Artístico",
      description: "Pintura e arte conceitual",
      preview: "https://images.unsplash.com/photo-1578926078261-92c86eec802f?w=400",
    },
    {
      id: "anime" as ImageStyle,
      title: "Anime",
      description: "Estilo anime japonês",
      preview: "https://images.unsplash.com/photo-1613376023733-0a73315d9b06?w=400",
    },
    {
      id: "3d" as ImageStyle,
      title: "3D Render",
      description: "Renderização 3D moderna",
      preview: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400",
    },
    {
      id: "ilustracao" as ImageStyle,
      title: "Ilustração",
      description: "Desenho vetorial e ilustrativo",
      preview: "https://images.unsplash.com/photo-1596854407944-bf87f6fdd49e?w=400",
    },
  ];

  const aspectRatioOptions = [
    { id: "1:1" as AspectRatio, label: "Quadrado", dimensions: "1024x1024" },
    { id: "16:9" as AspectRatio, label: "Paisagem", dimensions: "1920x1080" },
    { id: "9:16" as AspectRatio, label: "Retrato", dimensions: "1080x1920" },
    { id: "4:3" as AspectRatio, label: "Clássico", dimensions: "1600x1200" },
  ];

  const generateFinalPrompt = () => {
    let finalPrompt = prompt;
    
    if (contentType === "image") {
      const styleDescriptions: Record<ImageStyle, string> = {
        realista: "fotorealista, alta qualidade, detalhado, 8K",
        artistico: "arte conceitual, pintura digital, estilo artístico",
        anime: "estilo anime, arte japonesa, colorido",
        "3d": "renderização 3D, CGI, iluminação profissional",
        ilustracao: "ilustração vetorial, design gráfico, limpo"
      };
      
      finalPrompt += `, ${styleDescriptions[imageStyle]}, proporção ${aspectRatio}`;
    } else {
      finalPrompt += `, vídeo de ${videoDuration} segundos, cinematográfico, movimento suave`;
    }
    
    if (negativePrompt.trim()) {
      finalPrompt += `\n\nPrompt Negativo: ${negativePrompt}`;
    }
    
    return finalPrompt;
  };

  const handlePrepareGeneration = () => {
    const finalPrompt = generateFinalPrompt();
    setEditableFinalPrompt(finalPrompt);
    setShowFinalPrompt(true);
  };

  const handleGenerate = () => {
    setIsGenerating(true);
    setShowFinalPrompt(false);
    
    setTimeout(() => {
      const mockContent = {
        id: Date.now(),
        type: contentType,
        prompt: editableFinalPrompt || prompt,
        style: imageStyle,
        ratio: aspectRatio,
        model: aiModel,
        url: contentType === "image" 
          ? "https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?w=1200"
          : "https://images.unsplash.com/photo-1492619375914-88005aa9e8fb?w=1200",
        timestamp: new Date().toISOString(),
      };
      
      setGeneratedContent([mockContent, ...generatedContent]);
      setSelectedContent(mockContent.id);
      setIsGenerating(false);
    }, 3000);
  };

  const canGenerate = () => {
    return prompt.trim().length > 10;
  };

  const handleDownload = () => {
    console.log("Baixando conteúdo...");
  };

  const handleShare = () => {
    console.log("Compartilhando conteúdo...");
  };

  const currentModels = contentType === "image" ? imageModels : videoModels;

  return (
    <PageLayout maxWidth="full">
      {/* Header */}
      <div className="mb-8">
        <PageHeader
          title="Criação de Imagem e Vídeo"
          subtitle="Crie imagens e vídeos únicos usando inteligência artificial"
        />
      </div>

      <div className="max-w-6xl mx-auto space-y-6">
        {/* PASSO 1: Tipo de Conteúdo */}
        <Card>
          <div className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-6 h-6 bg-teal-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                1
              </div>
              <h3 className="text-sm font-semibold text-gray-900">
                Escolha o Tipo de Conteúdo
              </h3>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-2 gap-3">
              <button
                onClick={() => {
                  setContentType("image");
                  setAIModel("dalle3");
                }}
                className={`flex flex-col items-center gap-3 p-6 rounded-lg border-2 transition-all ${
                  contentType === "image"
                    ? "border-teal-500 bg-teal-50"
                    : "border-gray-200 hover:border-gray-300 bg-white"
                }`}
              >
                <ImageIcon className={`w-8 h-8 ${contentType === "image" ? "text-teal-600" : "text-gray-600"}`} />
                <span className="text-sm font-semibold text-gray-900">Imagem</span>
              </button>
              <button
                onClick={() => {
                  setContentType("video");
                  setAIModel("runway");
                }}
                className={`flex flex-col items-center gap-3 p-6 rounded-lg border-2 transition-all ${
                  contentType === "video"
                    ? "border-teal-500 bg-teal-50"
                    : "border-gray-200 hover:border-gray-300 bg-white"
                }`}
              >
                <Video className={`w-8 h-8 ${contentType === "video" ? "text-teal-600" : "text-gray-600"}`} />
                <span className="text-sm font-semibold text-gray-900">Vídeo</span>
              </button>
            </div>
          </div>
        </Card>

        {/* PASSO 2: Selecionar Modelo de IA */}
        <Card>
          <div className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-6 h-6 bg-teal-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                2
              </div>
              <h3 className="text-sm font-semibold text-gray-900">
                Selecione o Modelo de IA
              </h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {currentModels.map((model) => (
                <button
                  key={model.id}
                  onClick={() => setAIModel(model.id)}
                  className={`flex items-start gap-3 p-4 rounded-lg border-2 transition-all text-left ${
                    aiModel === model.id
                      ? "border-teal-500 bg-teal-50"
                      : "border-gray-200 hover:border-gray-300 bg-white"
                  }`}
                >
                  <span className="text-2xl">{model.icon}</span>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-gray-900 mb-1">{model.name}</p>
                    <p className="text-xs text-gray-600">{model.description}</p>
                  </div>
                  {aiModel === model.id && (
                    <Check className="w-5 h-5 text-teal-600 flex-shrink-0" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </Card>

        {/* PASSO 3: Descrição */}
        <Card>
          <div className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-6 h-6 bg-teal-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                3
              </div>
              <h3 className="text-sm font-semibold text-gray-900">
                Descreva sua Criação
              </h3>
            </div>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder={`Ex: ${contentType === "image" ? "Um gato astronauta flutuando no espaço com nebulosas coloridas ao fundo" : "Um vídeo time-lapse de uma flor desabrochando ao amanhecer"}`}
              rows={5}
              className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 resize-none"
            />
            <p className="text-xs text-gray-500 mt-2">
              {prompt.length} caracteres (mínimo 10)
            </p>
          </div>
        </Card>

        {/* PASSO 4: Configurações de Imagem */}
        {contentType === "image" && (
          <Card>
            <div className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-6 h-6 bg-teal-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                  4
                </div>
                <h3 className="text-sm font-semibold text-gray-900">
                  Configure o Estilo e Proporção
                </h3>
              </div>

              <div className="space-y-4">
                {/* Estilo Visual */}
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-3">
                    Estilo Visual
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
                    {imageStyleOptions.map((option) => (
                      <button
                        key={option.id}
                        onClick={() => setImageStyle(option.id)}
                        className={`flex flex-col items-center gap-2 p-3 rounded-lg border-2 transition-all ${
                          imageStyle === option.id
                            ? "border-teal-500 bg-teal-50"
                            : "border-gray-200 hover:border-gray-300 bg-white"
                        }`}
                      >
                        <img
                          src={option.preview}
                          alt={option.title}
                          className="w-full aspect-square rounded object-cover"
                        />
                        <p className="text-xs font-medium text-gray-900">{option.title}</p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Proporção */}
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-3">
                    Proporção da Imagem
                  </label>
                  <div className="grid grid-cols-4 gap-2">
                    {aspectRatioOptions.map((option) => (
                      <button
                        key={option.id}
                        onClick={() => setAspectRatio(option.id)}
                        className={`flex flex-col items-center gap-2 p-3 rounded-lg border-2 transition-all ${
                          aspectRatio === option.id
                            ? "border-teal-500 bg-teal-50"
                            : "border-gray-200 hover:border-gray-300 bg-white"
                        }`}
                      >
                        <div className={`${
                          option.id === "1:1" ? "w-8 h-8" :
                          option.id === "16:9" ? "w-10 h-6" :
                          option.id === "9:16" ? "w-5 h-8" :
                          "w-8 h-6"
                        } border-2 ${aspectRatio === option.id ? "border-teal-600" : "border-gray-400"} rounded`} />
                        <p className="text-xs font-medium text-gray-900">{option.label}</p>
                        <p className="text-[10px] text-gray-500">{option.id}</p>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Card>
        )}

        {/* PASSO 4: Configurações de Vídeo */}
        {contentType === "video" && (
          <Card>
            <div className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-6 h-6 bg-teal-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                  4
                </div>
                <h3 className="text-sm font-semibold text-gray-900">
                  Defina a Duração do Vídeo
                </h3>
              </div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Duração: {videoDuration} segundos
              </label>
              <input
                type="range"
                min="3"
                max="30"
                step="1"
                value={videoDuration}
                onChange={(e) => setVideoDuration(Number(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-teal-500"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-2">
                <span>3s</span>
                <span>30s</span>
              </div>
            </div>
          </Card>
        )}

        {/* PASSO 5: Prompt Negativo */}
        <Card>
          <div className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-6 h-6 bg-teal-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                5
              </div>
              <h3 className="text-sm font-semibold text-gray-900">
                Prompt Negativo (opcional)
              </h3>
            </div>
            <textarea
              value={negativePrompt}
              onChange={(e) => setNegativePrompt(e.target.value)}
              placeholder="Ex: desfocado, distorcido, má qualidade..."
              rows={3}
              className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 resize-none"
            />
            <p className="text-xs text-gray-500 mt-2">
              Descreva o que você NÃO quer ver no resultado
            </p>
          </div>
        </Card>

        {/* Botão Continuar */}
        <button
          onClick={handlePrepareGeneration}
          disabled={!canGenerate()}
          className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-teal-500 text-white rounded-lg text-base font-semibold hover:bg-teal-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl"
        >
          <Sparkles className="w-5 h-5" />
          Revisar e Gerar {contentType === "image" ? "Imagem" : "Vídeo"}
        </button>

        {/* SEÇÃO DE VISUALIZAÇÃO */}
        {(generatedContent.length > 0 || isGenerating) && (
          <Card>
            <div className="p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-teal-500 rounded-lg flex items-center justify-center">
                  <ImageIcon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">
                    {isGenerating ? "Gerando..." : "Conteúdo Gerado"}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {isGenerating ? "Aguarde enquanto criamos seu conteúdo" : `${generatedContent.length} ${generatedContent.length === 1 ? 'item criado' : 'itens criados'}`}
                  </p>
                </div>
              </div>

              {/* Indicador de Progresso */}
              {isGenerating && (
                <div className="space-y-4">
                  <div className="flex items-center gap-3 p-4 bg-teal-50 rounded-lg">
                    <Loader2 className="w-6 h-6 text-teal-600 animate-spin flex-shrink-0" />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-teal-900">
                        Gerando seu {contentType === "image" ? "imagem" : "vídeo"}...
                      </p>
                      <p className="text-xs text-teal-700">
                        Usando modelo {currentModels.find(m => m.id === aiModel)?.name}
                      </p>
                    </div>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                    <div className="bg-teal-500 h-2 rounded-full animate-pulse" style={{ width: "60%" }} />
                  </div>
                  
                  {/* Preview Skeleton */}
                  <div className="animate-pulse">
                    <div className="aspect-video bg-gray-200 rounded-lg" />
                  </div>
                </div>
              )}

              {/* Conteúdo Gerado */}
              {!isGenerating && generatedContent.length > 0 && selectedContent && (
                <div className="space-y-4">
                  {/* Preview Principal */}
                  <div className="relative group">
                    <img
                      src={generatedContent.find(c => c.id === selectedContent)?.url}
                      alt="Conteúdo gerado"
                      className="w-full rounded-lg"
                    />
                    {generatedContent.find(c => c.id === selectedContent)?.type === "video" && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <button className="w-16 h-16 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-lg transition-all">
                          <Play className="w-8 h-8 text-gray-900 ml-1" />
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Ações */}
                  <div className="flex gap-2">
                    <button
                      onClick={handleDownload}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-teal-500 text-white rounded-lg text-sm font-medium hover:bg-teal-600 transition-colors"
                    >
                      <Download className="w-4 h-4" />
                      Baixar
                    </button>
                    <button
                      onClick={handleShare}
                      className="flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
                    >
                      <Share2 className="w-4 h-4" />
                      Compartilhar
                    </button>
                    <button className="flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
                      <Heart className="w-4 h-4" />
                    </button>
                    <button className="flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
                      <Maximize2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Detalhes */}
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-900 mb-2">
                      <strong>Prompt usado:</strong> {generatedContent.find(c => c.id === selectedContent)?.prompt}
                    </p>
                    <div className="flex gap-4 text-xs text-gray-600">
                      <span><strong>Modelo:</strong> {currentModels.find(m => m.id === generatedContent.find(c => c.id === selectedContent)?.model)?.name}</span>
                      {contentType === "image" && (
                        <>
                          <span><strong>Estilo:</strong> {imageStyleOptions.find(s => s.id === generatedContent.find(c => c.id === selectedContent)?.style)?.title}</span>
                          <span><strong>Proporção:</strong> {generatedContent.find(c => c.id === selectedContent)?.ratio}</span>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Galeria de Miniaturas */}
                  {generatedContent.length > 1 && (
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 mb-3">Histórico de Criações</h4>
                      <div className="grid grid-cols-4 md:grid-cols-6 gap-3">
                        {generatedContent.map((content) => (
                          <button
                            key={content.id}
                            onClick={() => setSelectedContent(content.id)}
                            className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                              selectedContent === content.id
                                ? "border-teal-500 ring-2 ring-teal-200"
                                : "border-gray-200 hover:border-gray-300"
                            }`}
                          >
                            <img
                              src={content.url}
                              alt="Miniatura"
                              className="w-full h-full object-cover"
                            />
                            {content.type === "video" && (
                              <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                                <Play className="w-6 h-6 text-white" />
                              </div>
                            )}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </Card>
        )}

        {/* PASSO 4: Configurações de Vídeo */}
        {contentType === "video" && (
          <Card>
            <div className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-6 h-6 bg-teal-500 text-white rounded-full flex items-center justify-center text-xs font-bold">
                  4
                </div>
                <h3 className="text-sm font-semibold text-gray-900">
                  Defina a Duração do Vídeo
                </h3>
              </div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Duração: {videoDuration} segundos
              </label>
              <input
                type="range"
                min="3"
                max="30"
                step="1"
                value={videoDuration}
                onChange={(e) => setVideoDuration(Number(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-teal-500"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-2">
                <span>3s (Curto)</span>
                <span>15s (Médio)</span>
                <span>30s (Longo)</span>
              </div>
            </div>
          </Card>
        )}
      </div>

      {/* Modal de Prompt Final */}
      {showFinalPrompt && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl">
            <div className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-teal-500 rounded-lg flex items-center justify-center">
                  <Cpu className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Prompt Final</h3>
                  <p className="text-sm text-gray-600">Revise e edite antes de enviar ao modelo</p>
                </div>
              </div>

              <div className="mb-4">
                <label className="block text-xs font-semibold text-gray-700 mb-2">
                  Prompt que será enviado para {currentModels.find(m => m.id === aiModel)?.name}:
                </label>
                <textarea
                  value={editableFinalPrompt}
                  onChange={(e) => setEditableFinalPrompt(e.target.value)}
                  rows={8}
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 resize-none"
                />
              </div>

              {/* Informações do Modelo */}
              <div className="p-3 bg-teal-50 rounded-lg mb-4">
                <div className="flex items-center gap-2">
                  <span className="text-xl">{currentModels.find(m => m.id === aiModel)?.icon}</span>
                  <div>
                    <p className="text-xs font-semibold text-teal-900">
                      {currentModels.find(m => m.id === aiModel)?.name}
                    </p>
                    <p className="text-xs text-teal-700">
                      {currentModels.find(m => m.id === aiModel)?.description}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => setShowFinalPrompt(false)}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors"
                >
                  <ChevronRight className="w-4 h-4 rotate-180" />
                  Voltar
                </button>
                <button
                  onClick={handleGenerate}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-teal-500 text-white rounded-lg text-sm font-medium hover:bg-teal-600 transition-colors"
                >
                  <Sparkles className="w-4 h-4" />
                  Gerar Agora
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </PageLayout>
  );
}
