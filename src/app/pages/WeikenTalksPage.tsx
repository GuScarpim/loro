import { useState } from "react";
import { PageLayout, PageHeader, Card } from "../components/khon/PageLayout";
import { MessageSquare, Sparkles, Search } from "lucide-react";

const skyProducts = [
  { id: "sky-tv", name: "SKY TV", description: "Pacote de TV por assinatura premium" },
  { id: "sky-pre-pago", name: "SKY Pré-Pago", description: "Recarga e controle total do seu plano" },
  { id: "sky-hd", name: "SKY HD", description: "Alta definição para sua experiência" },
  { id: "sky-4k", name: "SKY 4K", description: "Qualidade ultra HD 4K" },
  { id: "sky-play", name: "SKY Play", description: "Streaming SKY on-demand" },
  { id: "sky-sports", name: "SKY Sports", description: "Canais esportivos premium" },
  { id: "sky-movies", name: "SKY Movies", description: "Filmes e séries exclusivos" },
  { id: "sky-kids", name: "SKY Kids", description: "Conteúdo infantil" },
];

const speakers = [
  { id: "1", name: "Carlos Mendes", role: "Diretor Comercial SKY", expertise: "Estratégia de Vendas" },
  { id: "2", name: "Ana Paula Silva", role: "Gerente de Produto SKY", expertise: "Inovação e Produto" },
  { id: "3", name: "Roberto Costa", role: "Head de Marketing SKY", expertise: "Marketing Digital" },
  { id: "4", name: "Juliana Santos", role: "Tech Lead SKY", expertise: "Tecnologia e Streaming" },
  { id: "5", name: "Fernando Lima", role: "VP de Negócios SKY", expertise: "Expansão de Mercado" },
  { id: "6", name: "Marina Oliveira", role: "Customer Success SKY", expertise: "Experiência do Cliente" },
];

export function WeikenTalksPage() {
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
  const [selectedSpeaker, setSelectedSpeaker] = useState<string>("");
  const [searchSpeaker, setSearchSpeaker] = useState("");

  const toggleProduct = (productId: string) => {
    setSelectedProducts((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const handleGoToChat = () => {
    const productsText = selectedProducts
      .map((id) => skyProducts.find((p) => p.id === id)?.name)
      .filter(Boolean)
      .join(", ");

    const speakerData = speakers.find((s) => s.id === selectedSpeaker);
    const speakerText = speakerData
      ? `${speakerData.name} (${speakerData.role})`
      : "";

    const prompt = `Gere um resumo executivo sobre as palestras da Convenção Weiken sobre os seguintes produtos SKY: ${productsText || "nenhum selecionado"}. Palestrante: ${speakerText || "não especificado"}. 

Inclua:
- Principais insights e destaques
- Novidades e lançamentos apresentados
- Estratégias de mercado discutidas
- Oportunidades de negócio
- Próximos passos e ações recomendadas`;

    // Here you would navigate to chat with the prompt
    // For now, we'll just show an alert
    alert(`Navegando para o chat com o seguinte prompt:\n\n${prompt}`);
    console.log("Prompt gerado:", prompt);
  };

  const filteredSpeakers = speakers.filter((speaker) =>
    speaker.name.toLowerCase().includes(searchSpeaker.toLowerCase()) ||
    speaker.role.toLowerCase().includes(searchSpeaker.toLowerCase())
  );

  const canGeneratePrompt = selectedProducts.length > 0 || selectedSpeaker !== "";

  return (
    <div className="flex flex-col h-full">
      <PageHeader
        title="Resumo de Palestras"
        subtitle="Selecione produtos SKY e palestrante para gerar resumo executivo da Convenção Weiken."
      />

      <div className="flex-1 overflow-y-auto pb-8">
        <div className="space-y-6">
          {/* Product Selection */}
          <Card>
            <div className="p-6">
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-gray-900 mb-1">
                  Produtos SKY
                </h3>
                <p className="text-xs text-gray-500">
                  Selecione um ou mais produtos para incluir no resumo
                </p>
              </div>

              <div className="grid grid-cols-4 gap-4">
                {skyProducts.map((product) => {
                  const isSelected = selectedProducts.includes(product.id);
                  return (
                    <button
                      key={product.id}
                      onClick={() => toggleProduct(product.id)}
                      className={`p-4 rounded-lg border-2 transition-all text-left ${
                        isSelected
                          ? "border-teal-500 bg-teal-50"
                          : "border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50"
                      }`}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="text-sm font-semibold text-gray-900">
                          {product.name}
                        </h4>
                        {isSelected && (
                          <div className="w-5 h-5 rounded-full bg-teal-500 flex items-center justify-center">
                            <svg
                              className="w-3 h-3 text-white"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={3}
                                d="M5 13l4 4L19 7"
                              />
                            </svg>
                          </div>
                        )}
                      </div>
                      <p className="text-xs text-gray-600">
                        {product.description}
                      </p>
                    </button>
                  );
                })}
              </div>

              {selectedProducts.length > 0 && (
                <div className="mt-4 p-3 bg-teal-50 rounded-lg border border-teal-100">
                  <p className="text-xs font-medium text-teal-700">
                    {selectedProducts.length}{" "}
                    {selectedProducts.length === 1
                      ? "produto selecionado"
                      : "produtos selecionados"}
                  </p>
                </div>
              )}
            </div>
          </Card>

          {/* Speaker Selection */}
          <Card>
            <div className="p-6">
              <div className="mb-6">
                <h3 className="text-sm font-semibold text-gray-900 mb-1">
                  Palestrante
                </h3>
                <p className="text-xs text-gray-500">
                  Selecione o palestrante da convenção
                </p>
              </div>

              {/* Search */}
              <div className="mb-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Buscar palestrante..."
                    value={searchSpeaker}
                    onChange={(e) => setSearchSpeaker(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>
              </div>

              {/* Speaker Cards */}
              <div className="grid grid-cols-3 gap-4">
                {filteredSpeakers.map((speaker) => {
                  const isSelected = selectedSpeaker === speaker.id;
                  return (
                    <button
                      key={speaker.id}
                      onClick={() =>
                        setSelectedSpeaker(
                          isSelected ? "" : speaker.id
                        )
                      }
                      className={`p-4 rounded-lg border-2 transition-all text-left ${
                        isSelected
                          ? "border-teal-500 bg-teal-50"
                          : "border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50"
                      }`}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-teal-400 to-blue-500 flex items-center justify-center">
                          <span className="text-white font-semibold text-sm">
                            {speaker.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")
                              .substring(0, 2)}
                          </span>
                        </div>
                        {isSelected && (
                          <div className="w-5 h-5 rounded-full bg-teal-500 flex items-center justify-center">
                            <svg
                              className="w-3 h-3 text-white"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={3}
                                d="M5 13l4 4L19 7"
                              />
                            </svg>
                          </div>
                        )}
                      </div>
                      <h4 className="text-sm font-semibold text-gray-900 mb-1">
                        {speaker.name}
                      </h4>
                      <p className="text-xs text-gray-600 mb-1">
                        {speaker.role}
                      </p>
                      <p className="text-xs text-teal-600 font-medium">
                        {speaker.expertise}
                      </p>
                    </button>
                  );
                })}
              </div>

              {selectedSpeaker && (
                <div className="mt-4 p-3 bg-teal-50 rounded-lg border border-teal-100">
                  <p className="text-xs font-medium text-teal-700">
                    Palestrante selecionado:{" "}
                    {speakers.find((s) => s.id === selectedSpeaker)?.name}
                  </p>
                </div>
              )}
            </div>
          </Card>

          {/* Generate Summary Button */}
          <Card>
            <div className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-semibold text-gray-900 mb-1">
                    Gerar Resumo Executivo
                  </h3>
                  <p className="text-xs text-gray-500">
                    Clique para ir ao chat com um prompt pré-configurado
                  </p>
                </div>
                <button
                  onClick={handleGoToChat}
                  disabled={!canGeneratePrompt}
                  className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium text-sm transition-all ${
                    canGeneratePrompt
                      ? "bg-teal-500 text-white hover:bg-teal-600 shadow-lg shadow-teal-500/30"
                      : "bg-gray-200 text-gray-400 cursor-not-allowed"
                  }`}
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Ir para o Chat</span>
                  <Sparkles className="w-4 h-4" />
                </button>
              </div>

              {!canGeneratePrompt && (
                <div className="mt-4 p-3 bg-amber-50 rounded-lg border border-amber-100">
                  <p className="text-xs text-amber-700">
                    ⚠️ Selecione pelo menos um produto ou palestrante para
                    continuar
                  </p>
                </div>
              )}
            </div>
          </Card>

          {/* Preview Section */}
          {canGeneratePrompt && (
            <Card>
              <div className="p-6">
                <h3 className="text-sm font-semibold text-gray-900 mb-4">
                  Preview do Prompt
                </h3>
                <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                  <p className="text-sm text-gray-700 whitespace-pre-wrap font-mono">
                    {`Gere um resumo executivo sobre as palestras da Convenção Weiken sobre os seguintes produtos SKY: ${
                      selectedProducts
                        .map((id) => skyProducts.find((p) => p.id === id)?.name)
                        .filter(Boolean)
                        .join(", ") || "nenhum selecionado"
                    }. Palestrante: ${
                      selectedSpeaker
                        ? `${speakers.find((s) => s.id === selectedSpeaker)?.name} (${
                            speakers.find((s) => s.id === selectedSpeaker)?.role
                          })`
                        : "não especificado"
                    }.

Inclua:
- Principais insights e destaques
- Novidades e lançamentos apresentados
- Estratégias de mercado discutidas
- Oportunidades de negócio
- Próximos passos e ações recomendadas`}
                  </p>
                </div>
              </div>
            </Card>
          )}

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-4">
            <Card>
              <div className="p-4">
                <p className="text-xs font-medium text-gray-600 mb-2">
                  Total de Produtos
                </p>
                <p className="text-2xl font-semibold text-gray-900">
                  {skyProducts.length}
                </p>
              </div>
            </Card>
            <Card>
              <div className="p-4">
                <p className="text-xs font-medium text-gray-600 mb-2">
                  Total de Palestrantes
                </p>
                <p className="text-2xl font-semibold text-gray-900">
                  {speakers.length}
                </p>
              </div>
            </Card>
            <Card>
              <div className="p-4">
                <p className="text-xs font-medium text-gray-600 mb-2">
                  Selecionados
                </p>
                <p className="text-2xl font-semibold text-teal-600">
                  {selectedProducts.length + (selectedSpeaker ? 1 : 0)}
                </p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
