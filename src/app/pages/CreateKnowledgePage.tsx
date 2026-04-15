import { useState } from "react";
import { PageLayout, PageHeader, Card } from "../components/khon/PageLayout";
import {
  ArrowLeft,
  Database,
  Upload,
  FileText,
  X,
  CheckCircle,
  Link2,
  Video,
  FileCheck,
} from "lucide-react";

interface FileItem {
  id: string;
  name: string;
  size: string;
  type: string;
}

interface CreateKnowledgePageProps {
  onBack?: () => void;
}

export function CreateKnowledgePage({ onBack }: CreateKnowledgePageProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    files: [] as FileItem[],
    urls: [] as string[],
    videos: [] as string[],
  });
  const [newUrl, setNewUrl] = useState("");
  const [newVideo, setNewVideo] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);

  const steps = [
    { number: 1, title: "Informações Básicas", icon: <Database /> },
    { number: 2, title: "Adicionar Conteúdo", icon: <Upload /> },
    { number: 3, title: "Revisão", icon: <FileCheck /> },
  ];

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      const newFiles: FileItem[] = Array.from(files).map((file) => ({
        id: Math.random().toString(36).substr(2, 9),
        name: file.name,
        size: `${(file.size / 1024).toFixed(1)} KB`,
        type: file.type,
      }));
      setFormData({ ...formData, files: [...formData.files, ...newFiles] });
    }
  };

  const removeFile = (id: string) => {
    setFormData({
      ...formData,
      files: formData.files.filter((f) => f.id !== id),
    });
  };

  const addUrl = () => {
    if (newUrl.trim()) {
      setFormData({ ...formData, urls: [...formData.urls, newUrl.trim()] });
      setNewUrl("");
    }
  };

  const removeUrl = (index: number) => {
    setFormData({
      ...formData,
      urls: formData.urls.filter((_, i) => i !== index),
    });
  };

  const addVideo = () => {
    if (newVideo.trim()) {
      setFormData({ ...formData, videos: [...formData.videos, newVideo.trim()] });
      setNewVideo("");
    }
  };

  const removeVideo = (index: number) => {
    setFormData({
      ...formData,
      videos: formData.videos.filter((_, i) => i !== index),
    });
  };

  const handleNext = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = () => {
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      if (onBack) {
        onBack();
      }
    }, 2000);
  };

  const canProceedStep1 = formData.name.trim().length > 0;
  const canProceedStep2 = formData.files.length > 0 || formData.urls.length > 0 || formData.videos.length > 0;
  const canSubmit = canProceedStep1 && canProceedStep2;

  return (
    <PageLayout maxWidth="full">
      {/* Header */}
      <div className="mb-8">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 mb-4 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Voltar para Arquivos de Conhecimento
        </button>

        <PageHeader
          title="Criar Base de Conhecimento"
          subtitle="Organize documentos e recursos para seus assistentes de IA"
        />
      </div>

      <div className="max-w-4xl mx-auto">
        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between relative">
            {/* Progress Line */}
            <div className="absolute top-6 left-0 right-0 h-0.5 bg-gray-200 -z-10">
              <div
                className="h-full bg-teal-500 transition-all duration-300"
                style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
              />
            </div>

            {steps.map((step) => (
              <div key={step.number} className="flex flex-col items-center gap-2 relative">
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                    currentStep >= step.number
                      ? "bg-teal-500 text-white"
                      : "bg-gray-200 text-gray-400"
                  }`}
                >
                  {currentStep > step.number ? (
                    <CheckCircle className="w-6 h-6" />
                  ) : (
                    step.number
                  )}
                </div>
                <span className="text-xs font-medium text-gray-600 absolute -bottom-6 whitespace-nowrap">
                  {step.title}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16">
          {/* Step 1: Informações Básicas */}
          {currentStep === 1 && (
            <Card>
              <div className="p-6 space-y-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center">
                    <Database className="w-5 h-5 text-teal-600" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-gray-900">
                      Informações Básicas
                    </h3>
                    <p className="text-sm text-gray-600">
                      Defina o nome e descrição da sua base de conhecimento
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Nome da Base de Conhecimento *
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      placeholder="Ex: Manual de Políticas Internas"
                      className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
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
                      placeholder="Descreva brevemente o conteúdo e propósito desta base de conhecimento..."
                      rows={4}
                      className="w-full px-4 py-3 bg-white border border-gray-200 rounded-lg text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 resize-none"
                    />
                  </div>
                </div>
              </div>
            </Card>
          )}

          {/* Step 2: Adicionar Conteúdo */}
          {currentStep === 2 && (
            <div className="space-y-6">
              {/* Upload de Arquivos */}
              <Card>
                <div className="p-6 space-y-4">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Upload className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-gray-900">
                        Upload de Documentos
                      </h3>
                      <p className="text-sm text-gray-600">
                        Adicione PDFs, documentos, planilhas e outros arquivos
                      </p>
                    </div>
                  </div>

                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-teal-500 transition-colors">
                    <input
                      type="file"
                      multiple
                      onChange={handleFileUpload}
                      className="hidden"
                      id="file-upload"
                      accept=".pdf,.doc,.docx,.txt,.csv,.xlsx,.xls"
                    />
                    <label
                      htmlFor="file-upload"
                      className="cursor-pointer flex flex-col items-center"
                    >
                      <Upload className="w-12 h-12 text-gray-400 mb-3" />
                      <p className="text-sm font-medium text-gray-700 mb-1">
                        Clique para fazer upload ou arraste arquivos
                      </p>
                      <p className="text-xs text-gray-500">
                        PDF, DOC, DOCX, TXT, CSV, XLSX (máx. 10MB por arquivo)
                      </p>
                    </label>
                  </div>

                  {formData.files.length > 0 && (
                    <div className="space-y-2">
                      <h4 className="text-sm font-medium text-gray-700">
                        Arquivos Adicionados ({formData.files.length})
                      </h4>
                      <div className="space-y-2">
                        {formData.files.map((file) => (
                          <div
                            key={file.id}
                            className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                          >
                            <div className="flex items-center gap-3 flex-1 min-w-0">
                              <FileText className="w-5 h-5 text-gray-400 flex-shrink-0" />
                              <div className="min-w-0 flex-1">
                                <p className="text-sm font-medium text-gray-900 truncate">
                                  {file.name}
                                </p>
                                <p className="text-xs text-gray-500">{file.size}</p>
                              </div>
                            </div>
                            <button
                              onClick={() => removeFile(file.id)}
                              className="p-1 text-gray-400 hover:text-red-600 transition-colors flex-shrink-0"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </Card>

              {/* URLs */}
              <Card>
                <div className="p-6 space-y-4">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                      <Link2 className="w-5 h-5 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-gray-900">
                        Links e URLs
                      </h3>
                      <p className="text-sm text-gray-600">
                        Adicione links para páginas web, artigos ou documentos online
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <input
                      type="url"
                      value={newUrl}
                      onChange={(e) => setNewUrl(e.target.value)}
                      onKeyPress={(e) => e.key === "Enter" && addUrl()}
                      placeholder="https://exemplo.com/documento"
                      className="flex-1 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
                    />
                    <button
                      onClick={addUrl}
                      disabled={!newUrl.trim()}
                      className="px-4 py-2 bg-teal-500 text-white rounded-lg text-sm font-medium hover:bg-teal-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Adicionar
                    </button>
                  </div>

                  {formData.urls.length > 0 && (
                    <div className="space-y-2">
                      {formData.urls.map((url, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                        >
                          <div className="flex items-center gap-3 flex-1 min-w-0">
                            <Link2 className="w-4 h-4 text-gray-400 flex-shrink-0" />
                            <p className="text-sm text-gray-900 truncate">{url}</p>
                          </div>
                          <button
                            onClick={() => removeUrl(index)}
                            className="p-1 text-gray-400 hover:text-red-600 transition-colors flex-shrink-0"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </Card>

              {/* Vídeos */}
              <Card>
                <div className="p-6 space-y-4">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                      <Video className="w-5 h-5 text-red-600" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-gray-900">
                        Vídeos do YouTube
                      </h3>
                      <p className="text-sm text-gray-600">
                        Adicione URLs de vídeos do YouTube para transcrição
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <input
                      type="url"
                      value={newVideo}
                      onChange={(e) => setNewVideo(e.target.value)}
                      onKeyPress={(e) => e.key === "Enter" && addVideo()}
                      placeholder="https://youtube.com/watch?v=..."
                      className="flex-1 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
                    />
                    <button
                      onClick={addVideo}
                      disabled={!newVideo.trim()}
                      className="px-4 py-2 bg-teal-500 text-white rounded-lg text-sm font-medium hover:bg-teal-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Adicionar
                    </button>
                  </div>

                  {formData.videos.length > 0 && (
                    <div className="space-y-2">
                      {formData.videos.map((video, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                        >
                          <div className="flex items-center gap-3 flex-1 min-w-0">
                            <Video className="w-4 h-4 text-gray-400 flex-shrink-0" />
                            <p className="text-sm text-gray-900 truncate">{video}</p>
                          </div>
                          <button
                            onClick={() => removeVideo(index)}
                            className="p-1 text-gray-400 hover:text-red-600 transition-colors flex-shrink-0"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </Card>
            </div>
          )}

          {/* Step 3: Revisão */}
          {currentStep === 3 && (
            <Card>
              <div className="p-6 space-y-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                    <FileCheck className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-gray-900">
                      Revisão Final
                    </h3>
                    <p className="text-sm text-gray-600">
                      Confira todas as informações antes de criar a base
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="p-4 bg-gray-50 rounded-lg">
                    <h4 className="text-sm font-semibold text-gray-900 mb-2">
                      Nome
                    </h4>
                    <p className="text-sm text-gray-700">{formData.name}</p>
                  </div>

                  {formData.description && (
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <h4 className="text-sm font-semibold text-gray-900 mb-2">
                        Descrição
                      </h4>
                      <p className="text-sm text-gray-700">{formData.description}</p>
                    </div>
                  )}

                  <div className="p-4 bg-gray-50 rounded-lg">
                    <h4 className="text-sm font-semibold text-gray-900 mb-3">
                      Conteúdo
                    </h4>
                    <div className="space-y-3">
                      {formData.files.length > 0 && (
                        <div>
                          <p className="text-xs font-medium text-gray-600 mb-2">
                            Arquivos ({formData.files.length})
                          </p>
                          <div className="space-y-1">
                            {formData.files.map((file) => (
                              <div
                                key={file.id}
                                className="flex items-center gap-2 text-sm text-gray-700"
                              >
                                <FileText className="w-4 h-4 text-gray-400" />
                                <span className="truncate">{file.name}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {formData.urls.length > 0 && (
                        <div>
                          <p className="text-xs font-medium text-gray-600 mb-2">
                            URLs ({formData.urls.length})
                          </p>
                          <div className="space-y-1">
                            {formData.urls.map((url, index) => (
                              <div
                                key={index}
                                className="flex items-center gap-2 text-sm text-gray-700"
                              >
                                <Link2 className="w-4 h-4 text-gray-400" />
                                <span className="truncate">{url}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {formData.videos.length > 0 && (
                        <div>
                          <p className="text-xs font-medium text-gray-600 mb-2">
                            Vídeos ({formData.videos.length})
                          </p>
                          <div className="space-y-1">
                            {formData.videos.map((video, index) => (
                              <div
                                key={index}
                                className="flex items-center gap-2 text-sm text-gray-700"
                              >
                                <Video className="w-4 h-4 text-gray-400" />
                                <span className="truncate">{video}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-8">
            <button
              onClick={handlePrevious}
              disabled={currentStep === 1}
              className="px-6 py-3 bg-white border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Anterior
            </button>

            {currentStep < 3 ? (
              <button
                onClick={handleNext}
                disabled={
                  (currentStep === 1 && !canProceedStep1) ||
                  (currentStep === 2 && !canProceedStep2)
                }
                className="px-6 py-3 bg-teal-500 text-white rounded-lg text-sm font-medium hover:bg-teal-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Próximo
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={!canSubmit}
                className="px-6 py-3 bg-teal-500 text-white rounded-lg text-sm font-medium hover:bg-teal-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Criar Base de Conhecimento
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Success Modal */}
      {showSuccess && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-lg shadow-xl max-w-md mx-4 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Base Criada com Sucesso!
            </h3>
            <p className="text-sm text-gray-600 mb-6">
              A base de conhecimento "{formData.name}" foi criada e está pronta para uso.
            </p>
            <div className="flex items-center justify-center gap-2 text-sm text-teal-600">
              <Database className="w-4 h-4" />
              <span>Redirecionando...</span>
            </div>
          </div>
        </div>
      )}
    </PageLayout>
  );
}
