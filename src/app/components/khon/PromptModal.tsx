import { useState, useEffect } from "react";
import { X, Info, Share2, Lock } from "lucide-react";

interface PromptModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave?: (data: any) => void;
  editData?: any;
}

export function PromptModal({ isOpen, onClose, onSave, editData }: PromptModalProps) {
  const [name, setName] = useState(editData?.name || "");
  const [description, setDescription] = useState(editData?.description || "");
  const [content, setContent] = useState(editData?.content || "");
  const [isShared, setIsShared] = useState(editData?.isShared || false);

  // Reset form when modal opens/closes or editData changes
  useEffect(() => {
    if (isOpen) {
      setName(editData?.name || "");
      setDescription(editData?.description || "");
      setContent(editData?.content || "");
      setIsShared(editData?.isShared || false);
    }
  }, [isOpen, editData]);

  if (!isOpen) return null;

  const handleSave = () => {
    onSave?.({ name, description, content, isShared });
    onClose();
  };

  const canSave = name.trim() !== "" && content.trim() !== "";

  // Detect variables in content
  const detectVariables = (text: string): string[] => {
    const regex = /\{\{([^}]+)\}\}/g;
    const matches = [];
    let match;
    while ((match = regex.exec(text)) !== null) {
      matches.push(match[1].trim());
    }
    return [...new Set(matches)]; // Remove duplicates
  };

  const variables = detectVariables(content);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />

      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">
              {editData ? "Editar Prompt" : "Criar Novo Prompt"}
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              {editData ? "Atualize as informações do seu prompt" : "Crie um prompt reutilizável para suas conversas"}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Info Banner */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex gap-3">
              <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-blue-900 mb-1">
                  O que é um Prompt?
                </h4>
                <p className="text-sm text-blue-800 mb-2">
                  Um prompt é uma instrução ou comando salvo que você pode reutilizar em suas conversas
                  com a IA. Crie prompts para tarefas recorrentes e economize tempo.
                </p>
                <ul className="text-sm text-blue-800 space-y-1 list-disc list-inside">
                  <li>Use variáveis com <code className="px-1.5 py-0.5 bg-blue-100 text-blue-900 rounded text-xs font-mono">{'{{variavel}}'}</code> para personalizar</li>
                  <li>Seja específico e claro nas instruções</li>
                  <li>Teste seu prompt antes de compartilhar</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Name Field */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Nome do Prompt <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex: User Storys, Análise de Dados, Email Marketing"
              className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
            />
            <p className="text-xs text-gray-500 mt-2">
              Escolha um nome descritivo que identifique facilmente o propósito do prompt.
            </p>
          </div>

          {/* Description Field */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Descrição
            </label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Ex: Cria user storys detalhadas para desenvolvimento"
              className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
            />
            <p className="text-xs text-gray-500 mt-2">
              Breve descrição sobre o que este prompt faz (opcional).
            </p>
          </div>

          {/* Content Field */}
          <div>
            <label className="block text-sm font-semibold text-gray-900 mb-2">
              Conteúdo do Prompt <span className="text-red-500">*</span>
            </label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Ex: Crie user storys detalhadas para a funcionalidade {{funcionalidade}}, incluindo critérios de aceitação, cenários de teste e estimativa de esforço."
              rows={8}
              className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 resize-none font-mono"
            />
            <p className="text-xs text-gray-500 mt-2">
              Escreva o conteúdo completo do prompt. Use{" "}
              <code className="px-1.5 py-0.5 bg-gray-200 text-gray-700 rounded text-xs font-mono">
                {'{{variavel}}'}
              </code>{" "}
              para criar campos dinâmicos.
            </p>
          </div>

          {/* Share Toggle */}
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
            <div className="flex items-start justify-between gap-4">
              <div className="flex gap-3 flex-1">
                {isShared ? (
                  <Share2 className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
                ) : (
                  <Lock className="w-5 h-5 text-gray-600 flex-shrink-0 mt-0.5" />
                )}
                <div className="flex-1">
                  <h4 className="text-sm font-semibold text-gray-900 mb-1">
                    {isShared ? "Prompt Compartilhado" : "Prompt Privado"}
                  </h4>
                  <p className="text-sm text-gray-600">
                    {isShared
                      ? "Este prompt está disponível para todos os usuários da empresa. Outros colaboradores podem visualizar e usar este prompt."
                      : "Este prompt é visível apenas para você. Ative o compartilhamento para que toda a empresa possa usar."}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsShared(!isShared)}
                className={`
                  relative inline-flex h-6 w-11 items-center rounded-full transition-colors
                  ${isShared ? "bg-teal-500" : "bg-gray-300"}
                `}
              >
                <span
                  className={`
                    inline-block h-4 w-4 transform rounded-full bg-white transition-transform
                    ${isShared ? "translate-x-6" : "translate-x-1"}
                  `}
                />
              </button>
            </div>
          </div>

          {/* Preview Section */}
          {content && (
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">
                Pré-visualização
              </label>
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                <p className="text-sm text-gray-700 whitespace-pre-wrap font-mono">
                  {content}
                </p>
              </div>
              {variables.length > 0 && (
                <div className="mt-3 p-3 bg-teal-50 border border-teal-200 rounded-lg">
                  <p className="text-xs font-semibold text-teal-900 mb-2">
                    Variáveis detectadas ({variables.length}):
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {variables.map((variable, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-teal-100 text-teal-700 rounded text-xs font-mono"
                      >
                        {`{{${variable}}}`}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              <p className="text-xs text-gray-500 mt-2">
                Assim é como seu prompt será exibido ao ser usado.
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-gray-200 bg-gray-50">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
          >
            Cancelar
          </button>

          <button
            onClick={handleSave}
            disabled={!canSave}
            className={`
              px-6 py-2.5 rounded-lg text-sm font-medium transition-colors
              ${
                canSave
                  ? "bg-teal-500 hover:bg-teal-600 text-white"
                  : "bg-gray-200 text-gray-400 cursor-not-allowed"
              }
            `}
          >
            {editData ? "Salvar Alterações" : "Criar Prompt"}
          </button>
        </div>
      </div>
    </div>
  );
}