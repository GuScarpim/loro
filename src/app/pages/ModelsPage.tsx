import { useState } from "react";
import { Sparkles, ChevronRight, Zap, Shield, Globe, Plus, Edit, Trash2 } from "lucide-react";
import { PageLayout, PageHeader, Card } from "../components/khon/PageLayout";

interface Model {
  id: number;
  name: string;
  provider: string;
  description: string;
  speed: string;
  capabilities: string[];
  status: string;
}

const initialModels: Model[] = [
  {
    id: 1,
    name: "Gemini Lite 2.5",
    provider: "Google",
    description: "Modelo leve e rápido para tarefas cotidianas e respostas rápidas",
    speed: "Rápido",
    capabilities: ["Texto", "Código", "Análise"],
    status: "active",
  },
  {
    id: 2,
    name: "GPT-4 Turbo",
    provider: "OpenAI",
    description: "Modelo avançado com maior capacidade de raciocínio e criatividade",
    speed: "Médio",
    capabilities: ["Texto", "Código", "Imagens", "Análise"],
    status: "available",
  },
  {
    id: 3,
    name: "Claude 3 Opus",
    provider: "Anthropic",
    description: "Excelente para análise detalhada e respostas longas e estruturadas",
    speed: "Médio",
    capabilities: ["Texto", "Código", "Documentos"],
    status: "available",
  },
  {
    id: 4,
    name: "Llama 3 70B",
    provider: "Meta",
    description: "Modelo open-source com ótimo desempenho em tarefas gerais",
    speed: "Rápido",
    capabilities: ["Texto", "Código"],
    status: "available",
  },
];

interface ModelsPageProps {
  onNavigateToAdd: () => void;
  onNavigateToEdit: (model: Model) => void;
}

export function ModelsPage({ onNavigateToAdd, onNavigateToEdit }: ModelsPageProps) {
  const [models, setModels] = useState<Model[]>(initialModels);

  const handleDeleteModel = (id: number) => {
    if (confirm("Tem certeza que deseja excluir este modelo?")) {
      setModels(models.filter((m) => m.id !== id));
    }
  };

  return (
    <PageLayout maxWidth="xl">
      <div className="mb-8 flex items-start justify-between">
        <PageHeader
          title="Modelos"
          subtitle="Escolha o modelo de IA mais adequado para sua tarefa"
        />
        <button
          onClick={onNavigateToAdd}
          className="px-4 py-2 bg-teal-500 text-white rounded-lg text-sm font-medium hover:bg-teal-600 transition-colors flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Adicionar Modelo
        </button>
      </div>

      <div className="grid gap-6">
        {models.map((model) => (
          <Card key={model.id}>
            <div className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{model.name}</h3>
                    <span className="px-2.5 py-0.5 bg-teal-50 text-teal-700 rounded text-xs font-medium">
                      {model.provider}
                    </span>
                    {model.status === "active" && (
                      <span className="px-2.5 py-0.5 bg-green-50 text-green-700 rounded text-xs font-medium">
                        Ativo
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-600 mb-4">{model.description}</p>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <Zap className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-700">{model.speed}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Shield className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-700">
                        {model.capabilities.join(", ")}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => onNavigateToEdit(model)}
                    className="p-2 text-gray-600 hover:text-teal-600 hover:bg-teal-50 rounded-lg transition-colors"
                    title="Editar"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDeleteModel(model.id)}
                    className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    title="Excluir"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </PageLayout>
  );
}
