import { useState } from "react";
import { PageLayout, Card } from "../components/khon/PageLayout";
import {
  ArrowLeft,
  Upload,
  ChevronDown,
  Tag,
  X,
  Plus,
} from "lucide-react";

interface ModelFormData {
  name: string;
  provider: string;
  modelId: string;
  description: string;
  visibility: string;
  preselected: boolean;
  tags: string[];
  systemPrompt: string;
  knowledge: string[];
  tools: string[];
  capacities: string[];
}

interface AddEditModelPageProps {
  onBack: () => void;
  model?: any;
}

export function AddEditModelPage({ onBack, model }: AddEditModelPageProps) {
  const [formData, setFormData] = useState<ModelFormData>({
    name: model?.name || "",
    provider: model?.provider || "",
    modelId: model?.modelId || "",
    description: model?.description || "",
    visibility: model?.visibility || "public",
    preselected: model?.preselected || false,
    tags: model?.tags || [],
    systemPrompt: model?.systemPrompt || "",
    knowledge: model?.knowledge || [],
    tools: model?.tools || [],
    capacities: model?.capacities || [],
  });

  const [newTag, setNewTag] = useState("");
  const [showAdvancedParams, setShowAdvancedParams] = useState(false);
  const [showJsonPreview, setShowJsonPreview] = useState(false);

  const handleAddTag = () => {
    if (newTag.trim() && !formData.tags.includes(newTag.trim())) {
      setFormData({
        ...formData,
        tags: [...formData.tags, newTag.trim()],
      });
      setNewTag("");
    }
  };

  const handleRemoveTag = (tag: string) => {
    setFormData({
      ...formData,
      tags: formData.tags.filter((t) => t !== tag),
    });
  };

  const toggleCapacity = (capacity: string) => {
    const capacities = formData.capacities || [];
    if (capacities.includes(capacity)) {
      setFormData({
        ...formData,
        capacities: capacities.filter((c) => c !== capacity),
      });
    } else {
      setFormData({
        ...formData,
        capacities: [...capacities, capacity],
      });
    }
  };

  const toggleTool = (tool: string) => {
    const tools = formData.tools || [];
    if (tools.includes(tool)) {
      setFormData({
        ...formData,
        tools: tools.filter((t) => t !== tool),
      });
    } else {
      setFormData({
        ...formData,
        tools: [...tools, tool],
      });
    }
  };

  const handleSave = () => {
    // Salvar e voltar
    onBack();
  };

  return (
    <PageLayout maxWidth="full">
      {/* Header */}
      <div className="mb-8">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-4 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span className="text-sm font-medium">Voltar para Modelos</span>
        </button>
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {model ? "Editar Modelo" : "Adicionar Modelo"}
            </h1>
            <p className="text-sm text-gray-600">
              Configure os parâmetros e capacidades do modelo de IA
            </p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={onBack}
              className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
            >
              Cancelar
            </button>
            <button
              onClick={handleSave}
              disabled={!formData.name || !formData.modelId}
              className="px-4 py-2 bg-teal-500 text-white rounded-lg text-sm font-medium hover:bg-teal-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Salvar e Atualizar
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="space-y-6">
          {/* Model Avatar */}
          <Card>
            <div className="p-6">
              <h4 className="text-sm font-semibold text-gray-900 mb-4">Model Avatar</h4>
              <div className="flex flex-col items-center">
                <div className="w-32 h-32 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center mb-3 hover:border-teal-500 transition-colors cursor-pointer">
                  <Upload className="w-10 h-10 text-gray-400" />
                </div>
                <button className="text-sm text-teal-600 hover:text-teal-700 font-medium">
                  Reset Image
                </button>
              </div>
            </div>
          </Card>

          {/* Controle de Acesso */}
          <Card>
            <div className="p-6">
              <h4 className="text-sm font-semibold text-gray-900 mb-4">
                Controle de Acesso
              </h4>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Visibilidade
                  </label>
                  <select
                    value={formData.visibility}
                    onChange={(e) =>
                      setFormData({ ...formData, visibility: e.target.value })
                    }
                    className="w-full px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
                  >
                    <option value="public">Público</option>
                    <option value="private">Privado</option>
                    <option value="restricted">Restrito</option>
                  </select>
                </div>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.visibility === "public"}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        visibility: e.target.checked ? "public" : "private",
                      })
                    }
                    className="w-4 h-4 text-teal-600 border-gray-300 rounded focus:ring-teal-500"
                  />
                  <span className="text-sm text-gray-700">
                    Acessível para todos os usuários
                  </span>
                </label>
              </div>
            </div>
          </Card>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Basic Information */}
          <Card>
            <div className="p-6 space-y-4">
              <h4 className="text-sm font-semibold text-gray-900 mb-4">
                Basic Information
              </h4>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nome do Modelo *
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Ex: Gemini Pro 2.5 ou GPT-4 Turbo"
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
                />
              </div>

              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-sm font-medium text-gray-900">Pre-selected model</p>
                  <p className="text-xs text-gray-600 mt-1">
                    Use this model as the parameter when no other defaults are available.
                  </p>
                </div>
                <button
                  onClick={() =>
                    setFormData({ ...formData, preselected: !formData.preselected })
                  }
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    formData.preselected ? "bg-teal-500" : "bg-gray-200"
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      formData.preselected ? "translate-x-6" : "translate-x-1"
                    }`}
                  />
                </button>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  ID do Modelo *
                </label>
                <input
                  type="text"
                  value={formData.modelId}
                  onChange={(e) => setFormData({ ...formData, modelId: e.target.value })}
                  placeholder="aws-1024-x-1024/20-steps/bedrock/amazon-nova-canvas-v1:0"
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Descrição
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  placeholder="Adicione uma descrição curta sobre o que esse modelo faz"
                  rows={3}
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Tags</label>
                <div className="flex flex-wrap gap-2 mb-3">
                  {formData.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1.5 bg-teal-50 text-teal-700 rounded-lg text-sm flex items-center gap-2"
                    >
                      {tag}
                      <button
                        onClick={() => handleRemoveTag(tag)}
                        className="hover:text-teal-900"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </span>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newTag}
                    onChange={(e) => setNewTag(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleAddTag()}
                    placeholder="Digite uma tag..."
                    className="flex-1 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
                  />
                  <button
                    onClick={handleAddTag}
                    className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors flex items-center gap-2"
                  >
                    <Tag className="w-4 h-4" />
                    Adicionar Tag
                  </button>
                </div>
              </div>
            </div>
          </Card>

          {/* Parâmetros do Modelo */}
          <Card>
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-sm font-semibold text-gray-900">
                  Parâmetros do Modelo
                </h4>
                <button
                  onClick={() => setShowAdvancedParams(!showAdvancedParams)}
                  className="text-sm text-teal-600 hover:text-teal-700 flex items-center gap-1"
                >
                  {showAdvancedParams ? "Hide" : "Show"} Advanced Params
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      showAdvancedParams ? "rotate-180" : ""
                    }`}
                  />
                </button>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Prompt do Sistema
                </label>
                <textarea
                  value={formData.systemPrompt}
                  onChange={(e) =>
                    setFormData({ ...formData, systemPrompt: e.target.value })
                  }
                  placeholder="e.g. | You are Mario from Super Mario Bros, acting as an assistant."
                  rows={6}
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 resize-none"
                />
              </div>
            </div>
          </Card>

          {/* Conhecimento */}
          <Card>
            <div className="p-6">
              <h4 className="text-sm font-semibold text-gray-900 mb-2">Conhecimento</h4>
              <p className="text-sm text-gray-600 mb-4">
                Os modelos e bases de conhecimento mais utilizados no presente da batalha
                "Conhecimento" primeiros.
              </p>
              <div className="flex gap-2">
                <button className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
                  Selecionar Conhecimento
                </button>
                <button className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
                  Fazer upload de Arquivos
                </button>
              </div>
            </div>
          </Card>

          {/* Ferramentas */}
          <Card>
            <div className="p-6">
              <h4 className="text-sm font-semibold text-gray-900 mb-2">Ferramentas</h4>
              <p className="text-sm text-gray-600 mb-4">
                Para adicionar ou os ferramentas mais utilizados no presente da batalha
                "Ferramentas" primeiros.
              </p>
              <div className="flex gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.tools.includes("magic-wand")}
                    onChange={() => toggleTool("magic-wand")}
                    className="w-4 h-4 text-teal-600 border-gray-300 rounded focus:ring-teal-500"
                  />
                  <span className="text-sm text-gray-700">Varinha Mágica</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.tools.includes("bing")}
                    onChange={() => toggleTool("bing")}
                    className="w-4 h-4 text-teal-600 border-gray-300 rounded focus:ring-teal-500"
                  />
                  <span className="text-sm text-gray-700">Bing</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.tools.includes("testcls")}
                    onChange={() => toggleTool("testcls")}
                    className="w-4 h-4 text-teal-600 border-gray-300 rounded focus:ring-teal-500"
                  />
                  <span className="text-sm text-gray-700">Testcls</span>
                </label>
              </div>
            </div>
          </Card>

          {/* Capacidades */}
          <Card>
            <div className="p-6">
              <h4 className="text-sm font-semibold text-gray-900 mb-4">Capacidades</h4>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { id: "vision", label: "Visão" },
                  { id: "file-upload", label: "Upload de Arquivos" },
                  { id: "web-search", label: "Pesquisa Na Web" },
                  { id: "code-interpreter", label: "Interpretador De Código" },
                  { id: "url", label: "URL" },
                  { id: "citations", label: "Citações" },
                ].map((capacity) => (
                  <label
                    key={capacity.id}
                    className="flex items-center gap-2 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={formData.capacities.includes(capacity.id)}
                      onChange={() => toggleCapacity(capacity.id)}
                      className="w-4 h-4 text-teal-600 border-gray-300 rounded focus:ring-teal-500"
                    />
                    <span className="text-sm text-gray-700">{capacity.label}</span>
                  </label>
                ))}
              </div>
            </div>
          </Card>

          {/* Pré-visualização JSON */}
          <Card>
            <div className="p-6">
              <button
                onClick={() => setShowJsonPreview(!showJsonPreview)}
                className="flex items-center justify-between w-full"
              >
                <h4 className="text-sm font-semibold text-gray-900">
                  Pré-visualização JSON
                </h4>
                <span className="text-sm text-teal-600">
                  {showJsonPreview ? "Ocultar" : "Mostrar"}
                </span>
              </button>
              {showJsonPreview && (
                <pre className="mt-4 p-4 bg-gray-900 text-gray-100 rounded-lg text-xs overflow-x-auto">
                  {JSON.stringify(formData, null, 2)}
                </pre>
              )}
            </div>
          </Card>
        </div>
      </div>
    </PageLayout>
  );
}
