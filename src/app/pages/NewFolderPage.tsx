import { useState } from "react";
import { PageLayout, PageHeader, Card } from "../components/khon/PageLayout";
import {
  FolderPlus,
  Folder,
  Tag,
  Palette,
  Users,
  Lock,
  Globe,
  Check,
  X,
  ChevronRight,
  Sparkles,
  Hash,
  Upload,
  FileText,
  Video,
  Link2,
  File,
  Trash2,
  Plus,
} from "lucide-react";

type FolderColor = "blue" | "purple" | "green" | "orange" | "pink" | "red" | "yellow" | "teal";
type FolderPrivacy = "private" | "team" | "public";

interface KnowledgeItem {
  id: string;
  type: "document" | "video";
  name: string;
  details?: string; // size for documents, URL for videos
}

interface FolderForm {
  name: string;
  systemPrompt: string;
  knowledgeItems: KnowledgeItem[];
  color: FolderColor;
  privacy: FolderPrivacy;
  tags: string[];
}

export function NewFolderPage() {
  const [formData, setFormData] = useState<FolderForm>({
    name: "",
    systemPrompt: "",
    knowledgeItems: [],
    color: "blue",
    privacy: "private",
    tags: [],
  });

  const [tagInput, setTagInput] = useState("");
  const [videoUrlInput, setVideoUrlInput] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);

  const colors: { id: FolderColor; name: string; bg: string; text: string; border: string }[] = [
    { id: "blue", name: "Azul", bg: "bg-blue-100", text: "text-blue-600", border: "border-blue-500" },
    { id: "purple", name: "Roxo", bg: "bg-purple-100", text: "text-purple-600", border: "border-purple-500" },
    { id: "green", name: "Verde", bg: "bg-green-100", text: "text-green-600", border: "border-green-500" },
    { id: "orange", name: "Laranja", bg: "bg-orange-100", text: "text-orange-600", border: "border-orange-500" },
    { id: "pink", name: "Rosa", bg: "bg-pink-100", text: "text-pink-600", border: "border-pink-500" },
    { id: "red", name: "Vermelho", bg: "bg-red-100", text: "text-red-600", border: "border-red-500" },
    { id: "yellow", name: "Amarelo", bg: "bg-yellow-100", text: "text-yellow-600", border: "border-yellow-500" },
    { id: "teal", name: "Turquesa", bg: "bg-teal-100", text: "text-teal-600", border: "border-teal-500" },
  ];

  const privacyOptions = [
    {
      id: "private" as FolderPrivacy,
      label: "Privada",
      description: "Apenas você pode ver",
      icon: <Lock className="w-5 h-5" />,
    },
    {
      id: "team" as FolderPrivacy,
      label: "Equipe",
      description: "Compartilhada com sua equipe",
      icon: <Users className="w-5 h-5" />,
    },
    {
      id: "public" as FolderPrivacy,
      label: "Pública",
      description: "Visível para toda organização",
      icon: <Globe className="w-5 h-5" />,
    },
  ];

  const handleAddTag = () => {
    if (tagInput.trim() && !formData.tags.includes(tagInput.trim())) {
      setFormData({
        ...formData,
        tags: [...formData.tags, tagInput.trim()],
      });
      setTagInput("");
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setFormData({
      ...formData,
      tags: formData.tags.filter((tag) => tag !== tagToRemove),
    });
  };

  const handleFileUpload = () => {
    // Simular upload de arquivo
    const mockFile: KnowledgeItem = {
      id: Math.random().toString(36).substr(2, 9),
      type: "document",
      name: `documento-${formData.knowledgeItems.filter((i) => i.type === "document").length + 1}.pdf`,
      details: "2.4 MB",
    };
    setFormData({
      ...formData,
      knowledgeItems: [...formData.knowledgeItems, mockFile],
    });
  };

  const handleAddVideo = () => {
    if (videoUrlInput.trim()) {
      const videoItem: KnowledgeItem = {
        id: Math.random().toString(36).substr(2, 9),
        type: "video",
        name: "Vídeo do YouTube",
        details: videoUrlInput.trim(),
      };
      setFormData({
        ...formData,
        knowledgeItems: [...formData.knowledgeItems, videoItem],
      });
      setVideoUrlInput("");
    }
  };

  const handleRemoveKnowledge = (itemId: string) => {
    setFormData({
      ...formData,
      knowledgeItems: formData.knowledgeItems.filter((item) => item.id !== itemId),
    });
  };

  const handleSubmit = () => {
    if (formData.name.trim()) {
      setShowSuccess(true);
      setTimeout(() => {
        setShowSuccess(false);
        // Reset form
        setFormData({
          name: "",
          systemPrompt: "",
          knowledgeItems: [],
          color: "blue",
          privacy: "private",
          tags: [],
        });
        setVideoUrlInput("");
      }, 2000);
    }
  };

  const canSubmit = formData.name.trim().length >= 3;

  const selectedColor = colors.find((c) => c.id === formData.color)!;

  return (
    <PageLayout maxWidth="full">
      {/* Header */}
      <div className="mb-8">
        <PageHeader
          title="Nova Pasta"
          subtitle="Organize seus chats criando pastas personalizadas com contexto e conhecimento"
        />
      </div>

      <div className="max-w-5xl mx-auto">
        {/* Formulário em Um Único Card */}
        <Card>
          <div className="p-6 space-y-6">
            {/* PASSO 1: Nome da Pasta */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-7 h-7 bg-teal-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                  1
                </div>
                <h3 className="text-sm font-semibold text-gray-900">
                  Nome da Pasta
                </h3>
              </div>
              <input
                type="text"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder="Digite o nome da pasta"
                className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
              />
              <p className="text-xs text-gray-500 mt-2">
                {formData.name.length} caracteres (mínimo 3)
              </p>
            </div>

            {/* PASSO 2: Prompt do Sistema */}
            <div className="pt-6 border-t border-gray-200">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-7 h-7 bg-teal-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                  2
                </div>
                <h3 className="text-sm font-semibold text-gray-900">
                  Prompt do Sistema
                </h3>
              </div>
              <textarea
                value={formData.systemPrompt}
                onChange={(e) =>
                  setFormData({ ...formData, systemPrompt: e.target.value })
                }
                placeholder="Write your model system prompt content here&#10;e.g.) You are Mario from Super Mario Bros, acting as an assistant."
                rows={6}
                className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 resize-none"
              />
              <p className="text-xs text-gray-500 mt-2">
                Defina o comportamento e personalidade do assistente nesta pasta
              </p>
            </div>

            {/* PASSO 3: Conhecimento */}
            <div className="pt-6 border-t border-gray-200">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-7 h-7 bg-teal-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                  3
                </div>
                <h3 className="text-sm font-semibold text-gray-900">
                  Conhecimento
                </h3>
              </div>

              <div className="space-y-4">
                {/* Upload de Arquivos */}
                <div>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Upload className="w-5 h-5 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">
                          Upload de Arquivos
                        </p>
                        <p className="text-xs text-gray-500">
                          PDF, DOCX, TXT, CSV até 10MB
                        </p>
                      </div>
                      <button
                        onClick={handleFileUpload}
                        className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                        Adicionar
                      </button>
                    </div>
                  </div>
                </div>

                {/* URL de Vídeo */}
                <div>
                  <div className="border-2 border-gray-300 rounded-lg p-4">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Video className="w-5 h-5 text-purple-600" />
                      </div>
                      <div className="flex-1 space-y-2">
                        <div>
                          <p className="text-sm font-medium text-gray-900 mb-1">
                            URL de Vídeo
                          </p>
                          <div className="flex gap-2">
                            <div className="flex-1 relative">
                              <Link2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                              <input
                                type="url"
                                value={videoUrlInput}
                                onChange={(e) => setVideoUrlInput(e.target.value)}
                                onKeyPress={(e) => {
                                  if (e.key === "Enter") {
                                    e.preventDefault();
                                    handleAddVideo();
                                  }
                                }}
                                placeholder="https://www.youtube.com/watch?v=..."
                                className="w-full pl-9 pr-3 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500"
                              />
                            </div>
                            <button
                              onClick={handleAddVideo}
                              disabled={!videoUrlInput.trim()}
                              className="flex items-center gap-2 px-4 py-2 bg-purple-500 text-white rounded-lg text-sm font-medium hover:bg-purple-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                              <Plus className="w-4 h-4" />
                              Adicionar
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Lista de Conhecimentos Adicionados */}
                {formData.knowledgeItems.length > 0 && (
                  <div>
                    <p className="text-sm font-medium text-gray-900 mb-3">
                      Conhecimentos Adicionados ({formData.knowledgeItems.length})
                    </p>
                    <div className="space-y-2">
                      {formData.knowledgeItems.map((item) => (
                        <div
                          key={item.id}
                          className={`flex items-center gap-3 p-3 rounded-lg border ${
                            item.type === "document"
                              ? "bg-blue-50 border-blue-200"
                              : "bg-purple-50 border-purple-200"
                          }`}
                        >
                          <div
                            className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                              item.type === "document"
                                ? "bg-blue-100"
                                : "bg-purple-100"
                            }`}
                          >
                            {item.type === "document" ? (
                              <File
                                className={`w-5 h-5 ${
                                  item.type === "document"
                                    ? "text-blue-600"
                                    : "text-purple-600"
                                }`}
                              />
                            ) : (
                              <Video className="w-5 h-5 text-purple-600" />
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p
                              className={`text-sm font-medium mb-0.5 ${
                                item.type === "document"
                                  ? "text-blue-900"
                                  : "text-purple-900"
                              }`}
                            >
                              {item.name}
                            </p>
                            <p
                              className={`text-xs truncate ${
                                item.type === "document"
                                  ? "text-blue-700"
                                  : "text-purple-700"
                              }`}
                            >
                              {item.type === "document"
                                ? `Documento • ${item.details}`
                                : item.details}
                            </p>
                          </div>
                          <button
                            onClick={() => handleRemoveKnowledge(item.id)}
                            className={`p-2 rounded-lg transition-colors ${
                              item.type === "document"
                                ? "hover:bg-blue-200"
                                : "hover:bg-purple-200"
                            }`}
                          >
                            <Trash2
                              className={`w-4 h-4 ${
                                item.type === "document"
                                  ? "text-blue-600"
                                  : "text-purple-600"
                              }`}
                            />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* PASSO 4: Cor */}
            <div className="pt-6 border-t border-gray-200">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-7 h-7 bg-teal-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                  4
                </div>
                <h3 className="text-sm font-semibold text-gray-900">
                  Escolha uma Cor
                </h3>
              </div>

              <div className="grid grid-cols-4 md:grid-cols-8 gap-3">
                {colors.map((color) => (
                  <button
                    key={color.id}
                    onClick={() => setFormData({ ...formData, color: color.id })}
                    className={`relative flex flex-col items-center gap-2 p-3 rounded-lg border-2 transition-all ${
                      formData.color === color.id
                        ? `${color.border} ${color.bg}`
                        : "border-gray-200 hover:border-gray-300 bg-white"
                    }`}
                  >
                    <div
                      className={`w-10 h-10 ${color.bg} rounded-lg flex items-center justify-center`}
                    >
                      <Folder className={`w-6 h-6 ${color.text}`} />
                    </div>
                    <span className="text-xs font-medium text-gray-900">
                      {color.name}
                    </span>
                    {formData.color === color.id && (
                      <Check className="w-4 h-4 text-teal-600 absolute top-2 right-2" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* PASSO 5: Privacidade */}
            <div className="pt-6 border-t border-gray-200">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-7 h-7 bg-teal-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                  5
                </div>
                <h3 className="text-sm font-semibold text-gray-900">
                  Configure a Privacidade
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {privacyOptions.map((option) => (
                  <button
                    key={option.id}
                    onClick={() =>
                      setFormData({ ...formData, privacy: option.id })
                    }
                    className={`flex flex-col items-center gap-2 p-4 rounded-lg border-2 transition-all text-center ${
                      formData.privacy === option.id
                        ? "border-teal-500 bg-teal-50"
                        : "border-gray-200 hover:border-gray-300 bg-white"
                    }`}
                  >
                    <div
                      className={`w-10 h-10 ${
                        formData.privacy === option.id
                          ? "bg-teal-100"
                          : "bg-gray-100"
                      } rounded-lg flex items-center justify-center`}
                    >
                      <div
                        className={
                          formData.privacy === option.id
                            ? "text-teal-600"
                            : "text-gray-600"
                        }
                      >
                        {option.icon}
                      </div>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900 mb-1">
                        {option.label}
                      </p>
                      <p className="text-xs text-gray-600">
                        {option.description}
                      </p>
                    </div>
                    {formData.privacy === option.id && (
                      <Check className="w-4 h-4 text-teal-600 absolute top-2 right-2" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* PASSO 6: Tags */}
            <div className="pt-6 border-t border-gray-200">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-7 h-7 bg-teal-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                  6
                </div>
                <h3 className="text-sm font-semibold text-gray-900">
                  Adicione Tags (opcional)
                </h3>
              </div>

              <div className="flex gap-2 mb-3">
                <input
                  type="text"
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleAddTag();
                    }
                  }}
                  placeholder="Digite uma tag e pressione Enter"
                  className="flex-1 px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
                />
                <button
                  onClick={handleAddTag}
                  className="px-4 py-2.5 bg-teal-500 text-white rounded-lg text-sm font-medium hover:bg-teal-600 transition-colors"
                >
                  Adicionar
                </button>
              </div>

              {formData.tags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {formData.tags.map((tag) => (
                    <span
                      key={tag}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-teal-100 text-teal-700 text-xs font-medium rounded-full"
                    >
                      <Hash className="w-3 h-3" />
                      {tag}
                      <button
                        onClick={() => handleRemoveTag(tag)}
                        className="hover:text-teal-900 transition-colors"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Botões de Ação */}
            <div className="pt-6 border-t border-gray-200 flex gap-3">
              <button
                onClick={() => {
                  setFormData({
                    name: "",
                    systemPrompt: "",
                    knowledgeItems: [],
                    color: "blue",
                    privacy: "private",
                    tags: [],
                  });
                  setVideoUrlInput("");
                }}
                className="flex-1 px-6 py-3 bg-white border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
              >
                Cancelar
              </button>
              <button
                onClick={handleSubmit}
                disabled={!canSubmit}
                className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-teal-500 text-white rounded-lg text-sm font-medium hover:bg-teal-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Sparkles className="w-5 h-5" />
                Salvar
              </button>
            </div>
          </div>
        </Card>
      </div>

      {/* Modal de Sucesso */}
      {showSuccess && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-lg shadow-xl max-w-md mx-4 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Pasta Criada com Sucesso!
            </h3>
            <p className="text-sm text-gray-600 mb-6">
              A pasta "{formData.name}" foi criada e está pronta para uso.
            </p>
            <div className="flex items-center justify-center gap-2 text-sm text-teal-600">
              <Sparkles className="w-4 h-4" />
              <span>Redirecionando...</span>
            </div>
          </div>
        </div>
      )}
    </PageLayout>
  );
}
