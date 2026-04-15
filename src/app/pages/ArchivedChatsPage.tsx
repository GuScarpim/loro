import { Search, MessageSquare, Calendar, Download, ArchiveRestore } from "lucide-react";
import { PageLayout, PageHeader, Card } from "../components/khon/PageLayout";
import { PrimaryButton } from "../components/khon/PrimaryButton";
import { useState } from "react";

const archivedChats = [
  {
    id: 1,
    title: "Ajuda para elaborar AI...",
    description: "Receitas, ações, responsividade...",
    updatedAt: "2024-02-10",
    messages: 42,
  },
  {
    id: 2,
    title: "Ajudar a escrever um ...",
    description: "Interações com telas, elem...",
    updatedAt: "2024-02-08",
    messages: 28,
  },
  {
    id: 3,
    title: "Elaboração de Status...",
    description: "Inovações, processos pessoa...",
    updatedAt: "2024-02-05",
    messages: 15,
  },
  {
    id: 4,
    title: "Auxílio para criação d...",
    description: "Ensaio, cronograma...",
    updatedAt: "2024-02-03",
    messages: 67,
  },
  {
    id: 5,
    title: "Últimos 7 dias",
    description: "Conversação sobre planejamento estratégico",
    updatedAt: "2024-01-30",
    messages: 34,
  },
  {
    id: 6,
    title: "Resultados último jogo SA",
    description: "Análise de dados esportivos",
    updatedAt: "2024-01-28",
    messages: 19,
  },
  {
    id: 7,
    title: "Guia de Botões Esportivo",
    description: "Design system e componentes UI",
    updatedAt: "2024-01-25",
    messages: 52,
  },
];

export function ArchivedChatsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"title" | "updatedAt">("updatedAt");
  const [selectedChats, setSelectedChats] = useState<number[]>([]);

  const filteredChats = archivedChats
    .filter((chat) =>
      chat.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      chat.description.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === "title") {
        return a.title.localeCompare(b.title);
      }
      return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
    });

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return "Hoje";
    if (diffDays === 1) return "Ontem";
    if (diffDays < 7) return `${diffDays} dias atrás`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} semanas atrás`;
    return date.toLocaleDateString("pt-BR");
  };

  const toggleSelectAll = () => {
    if (selectedChats.length === filteredChats.length) {
      setSelectedChats([]);
    } else {
      setSelectedChats(filteredChats.map(chat => chat.id));
    }
  };

  const toggleSelectChat = (chatId: number) => {
    setSelectedChats(prev =>
      prev.includes(chatId)
        ? prev.filter(id => id !== chatId)
        : [...prev, chatId]
    );
  };

  const handleUnarchive = () => {
    console.log("Desarquivando chats:", selectedChats);
    // Implementar lógica de desarquivar
    setSelectedChats([]);
  };

  const handleExport = () => {
    console.log("Exportando chats:", selectedChats);
    // Implementar lógica de exportar
  };

  const allSelected = selectedChats.length === filteredChats.length && filteredChats.length > 0;
  const someSelected = selectedChats.length > 0;

  return (
    <PageLayout maxWidth="xl">
      <PageHeader
        title="Chats Arquivados"
        subtitle={`${filteredChats.length} conversas arquivadas`}
      />

      {/* Search & Actions */}
      <div className="mb-6 space-y-4">
        {/* Search Bar */}
        <div className="flex items-center gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Pesquisar Chats"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
            />
          </div>
        </div>

        {/* Selection and Action Buttons */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={allSelected}
                onChange={toggleSelectAll}
                className="w-4 h-4 text-teal-500 border-gray-300 rounded focus:ring-teal-500"
              />
              <span className="text-sm font-medium text-gray-700">
                Selecionar todos {selectedChats.length > 0 && `(${selectedChats.length})`}
              </span>
            </label>
          </div>

          {someSelected && (
            <div className="flex items-center gap-3">
              <button
                onClick={handleUnarchive}
                className="flex items-center gap-2 px-4 py-2.5 bg-teal-500 hover:bg-teal-600 text-white rounded-lg text-sm font-medium transition-colors"
              >
                <ArchiveRestore className="w-4 h-4" />
                Desarquivar Selecionados
              </button>
              <button
                onClick={handleExport}
                className="flex items-center gap-2 px-4 py-2.5 bg-white hover:bg-gray-50 text-gray-700 border border-gray-300 rounded-lg text-sm font-medium transition-colors"
              >
                <Download className="w-4 h-4" />
                Exportar Selecionados
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Chats Grid */}
      {filteredChats.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredChats.map((chat) => (
            <Card key={chat.id} padding="none" hover>
              <div className="relative">
                {/* Checkbox */}
                <div className="absolute top-3 left-3 z-10">
                  <input
                    type="checkbox"
                    checked={selectedChats.includes(chat.id)}
                    onChange={() => toggleSelectChat(chat.id)}
                    onClick={(e) => e.stopPropagation()}
                    className="w-4 h-4 text-teal-500 border-gray-300 rounded focus:ring-teal-500 cursor-pointer"
                  />
                </div>

                <button className="w-full p-4 text-left group">
                  <div className="space-y-3">
                    {/* Icon */}
                    <div className="w-10 h-10 rounded-lg bg-teal-100 flex items-center justify-center ml-6">
                      <MessageSquare className="w-5 h-5 text-teal-600" />
                    </div>

                    {/* Title & Description */}
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1 line-clamp-1 group-hover:text-teal-600 transition-colors">
                        {chat.title}
                      </h3>
                      <p className="text-sm text-gray-500 line-clamp-2">
                        {chat.description}
                      </p>
                    </div>

                    {/* Metadata */}
                    <div className="flex items-center justify-between text-xs text-gray-500 pt-2 border-t border-gray-100">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{formatDate(chat.updatedAt)}</span>
                      </div>
                      <span>{chat.messages} msgs</span>
                    </div>
                  </div>
                </button>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <Card padding="lg">
          <div className="text-center py-12">
            <MessageSquare className="w-12 h-12 mx-auto mb-4 text-gray-300" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Nenhum chat encontrado
            </h3>
            <p className="text-sm text-gray-500">
              Tente ajustar sua busca ou filtros
            </p>
          </div>
        </Card>
      )}
    </PageLayout>
  );
}