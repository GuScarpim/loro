import { useState, useEffect } from "react";
import { X, Upload, File, Trash2, Info } from "lucide-react";

interface KnowledgeBaseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave?: (data: any) => void;
  editData?: any;
}

export function KnowledgeBaseModal({ isOpen, onClose, onSave, editData }: KnowledgeBaseModalProps) {
  const [step, setStep] = useState(1);
  const [name, setName] = useState(editData?.name || "");
  const [description, setDescription] = useState(editData?.description || "");
  const [files, setFiles] = useState<Array<{ id: number; name: string; size: string }>>(
    editData?.files || []
  );
  const [dragActive, setDragActive] = useState(false);

  // Reset form when modal opens/closes or editData changes
  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setName(editData?.name || "");
      setDescription(editData?.description || "");
      setFiles(editData?.files || []);
    }
  }, [isOpen, editData]);

  if (!isOpen) return null;

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      // Simular adição de arquivos
      const newFiles = Array.from(e.dataTransfer.files).map((file, index) => ({
        id: files.length + index + 1,
        name: file.name,
        size: `${(file.size / 1024).toFixed(1)} KB`,
      }));
      setFiles([...files, ...newFiles]);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const newFiles = Array.from(e.target.files).map((file, index) => ({
        id: files.length + index + 1,
        name: file.name,
        size: `${(file.size / 1024).toFixed(1)} KB`,
      }));
      setFiles([...files, ...newFiles]);
    }
  };

  const removeFile = (fileId: number) => {
    setFiles(files.filter((f) => f.id !== fileId));
  };

  const handleSave = () => {
    onSave?.({ name, description, files });
    onClose();
  };

  const canContinue = () => {
    if (step === 1) return name.trim() !== "";
    if (step === 2) return files.length > 0;
    return true;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />

      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">
              {editData ? "Editar Base de Conhecimento" : "Criar Base de Conhecimento"}
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Passo {step} de 3: {step === 1 ? "Informações Básicas" : step === 2 ? "Adicionar Conteúdo" : "Revisar"}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="px-6 py-3 bg-gray-50 border-b border-gray-200">
          <div className="flex items-center gap-2">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex-1">
                <div
                  className={`h-2 rounded-full transition-colors ${
                    s <= step ? "bg-teal-500" : "bg-gray-200"
                  }`}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {/* Step 1: Basic Information */}
          {step === 1 && (
            <div className="space-y-6 max-w-2xl">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex gap-3">
                  <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-semibold text-blue-900 mb-1">
                      O que é uma Base de Conhecimento?
                    </h4>
                    <p className="text-sm text-blue-800">
                      Uma Base de Conhecimento é uma coleção de documentos, arquivos e informações
                      que o assistente de IA pode usar para responder perguntas específicas sobre
                      seu negócio, produtos ou processos. Você pode fazer upload de PDFs, documentos,
                      planilhas e outros arquivos.
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Nome da Base de Conhecimento
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ex: Guia de programação"
                  className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
                />
                <p className="text-xs text-gray-500 mt-2">
                  Escolha um nome descritivo que identifique facilmente o conteúdo desta base.
                </p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Descrição
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Ex: Guia da programação da SKY"
                  rows={4}
                  className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 resize-none"
                />
                <p className="text-xs text-gray-500 mt-2">
                  Descreva brevemente o tipo de informação contida nesta base de conhecimento.
                </p>
              </div>
            </div>
          )}

          {/* Step 2: Upload Files */}
          {step === 2 && (
            <div className="space-y-6">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <div className="flex gap-3">
                  <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-semibold text-blue-900 mb-1">
                      Como adicionar conteúdo?
                    </h4>
                    <ul className="text-sm text-blue-800 space-y-1 list-disc list-inside">
                      <li>Arraste e solte arquivos na área abaixo</li>
                      <li>Ou clique no botão "Adicionar Conteúdo" para selecionar arquivos</li>
                      <li>Formatos suportados: PDF, DOCX, TXT, CSV, XLSX</li>
                      <li>Tamanho máximo por arquivo: 50MB</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Upload Area */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="block text-sm font-semibold text-gray-900">
                    Arquivos e Conteúdo
                  </label>
                  <label className="px-4 py-2 bg-teal-500 hover:bg-teal-600 text-white rounded-lg text-sm font-medium cursor-pointer transition-colors">
                    <input
                      type="file"
                      multiple
                      onChange={handleFileInput}
                      className="hidden"
                    />
                    <span>Adicionar Conteúdo</span>
                  </label>
                </div>

                <div
                  onDragEnter={handleDrag}
                  onDragLeave={handleDrag}
                  onDragOver={handleDrag}
                  onDrop={handleDrop}
                  className={`
                    border-2 border-dashed rounded-xl p-12 text-center transition-colors
                    ${
                      dragActive
                        ? "border-teal-500 bg-teal-50"
                        : "border-gray-300 bg-gray-50"
                    }
                  `}
                >
                  <Upload className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                  <p className="text-sm font-medium text-gray-900 mb-1">
                    Drag and drop files here
                  </p>
                  <p className="text-xs text-gray-500">
                    or select a file to view from the collection
                  </p>
                </div>
              </div>

              {/* Files List */}
              {files.length > 0 && (
                <div>
                  <h4 className="text-sm font-semibold text-gray-900 mb-3">
                    Arquivos Adicionados ({files.length})
                  </h4>
                  <div className="space-y-2">
                    {files.map((file) => (
                      <div
                        key={file.id}
                        className="flex items-center justify-between p-3 bg-white border border-gray-200 rounded-lg hover:border-gray-300 transition-colors"
                      >
                        <div className="flex items-center gap-3 flex-1 min-w-0">
                          <File className="w-5 h-5 text-teal-600 flex-shrink-0" />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-gray-900 truncate">
                              {file.name}
                            </p>
                            <p className="text-xs text-gray-500">{file.size}</p>
                          </div>
                        </div>
                        <button
                          onClick={() => removeFile(file.id)}
                          className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Step 3: Review */}
          {step === 3 && (
            <div className="space-y-6 max-w-2xl">
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex gap-3">
                  <Info className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-semibold text-green-900 mb-1">
                      Quase lá! Revise as informações
                    </h4>
                    <p className="text-sm text-green-800">
                      Confira se todas as informações estão corretas antes de criar a base de
                      conhecimento. Você poderá editar tudo depois.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-lg p-6 space-y-4">
                <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                    Nome
                  </label>
                  <p className="text-base font-semibold text-gray-900 mt-1">{name}</p>
                </div>

                <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                    Descrição
                  </label>
                  <p className="text-sm text-gray-700 mt-1">{description || "Sem descrição"}</p>
                </div>

                <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                    Arquivos
                  </label>
                  <p className="text-sm text-gray-700 mt-1">
                    {files.length} arquivo(s) adicionado(s)
                  </p>
                  {files.length > 0 && (
                    <ul className="mt-2 space-y-1">
                      {files.map((file) => (
                        <li key={file.id} className="text-xs text-gray-600 flex items-center gap-2">
                          <File className="w-3 h-3" />
                          {file.name}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-gray-200 bg-gray-50">
          <button
            onClick={() => {
              if (step > 1) setStep(step - 1);
              else onClose();
            }}
            className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
          >
            {step === 1 ? "Cancelar" : "Voltar"}
          </button>

          <div className="flex items-center gap-3">
            {step < 3 ? (
              <button
                onClick={() => setStep(step + 1)}
                disabled={!canContinue()}
                className={`
                  px-6 py-2.5 rounded-lg text-sm font-medium transition-colors
                  ${
                    canContinue()
                      ? "bg-teal-500 hover:bg-teal-600 text-white"
                      : "bg-gray-200 text-gray-400 cursor-not-allowed"
                  }
                `}
              >
                Continuar
              </button>
            ) : (
              <button
                onClick={handleSave}
                className="px-6 py-2.5 bg-teal-500 hover:bg-teal-600 text-white rounded-lg text-sm font-medium transition-colors"
              >
                {editData ? "Salvar Alterações" : "Criar Base de Conhecimento"}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}