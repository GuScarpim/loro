import { useState } from "react";
import { Plus, Search, MoreVertical, Database, Calendar, User } from "lucide-react";
import { PageLayout, PageHeader, Card } from "../components/khon/PageLayout";
import { PrimaryButton } from "../components/khon/PrimaryButton";
import { KnowledgeBaseModal } from "../components/khon/KnowledgeBaseModal";

const knowledgeBases = [
  {
    id: 1,
    name: "Oraculo",
    badge: "COLEÇÃO",
    description: "Receitas, ações, responsividade...",
    author: "Gustavo Scarpim",
    updatedAt: "14 jun",
    filesCount: 12,
  },
  {
    id: 2,
    name: "Romi",
    badge: "COLEÇÃO",
    description: "Solicitação em excel da Romi",
    author: "Maurilio Paulo Da Silva",
    updatedAt: "15 dias",
    filesCount: 8,
  },
  {
    id: 3,
    name: "Fitnes",
    badge: "COLEÇÃO",
    description: "Solicitação em fitness",
    author: "Gustavo Scarpim",
    updatedAt: "22 dias",
    filesCount: 5,
  },
];

interface KnowledgeBasePageProps {
  onNavigateToCreate?: () => void;
}

export function KnowledgeBasePage({ onNavigateToCreate }: KnowledgeBasePageProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [bases, setBases] = useState(knowledgeBases);
  const [editingBase, setEditingBase] = useState<any>(null);

  const filteredBases = bases.filter(
    (base) =>
      base.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      base.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCreateBase = (data: any) => {
    if (editingBase) {
      // Update existing base
      setBases(bases.map(base => 
        base.id === editingBase.id 
          ? { ...base, name: data.name, description: data.description, filesCount: data.files.length, updatedAt: "Agora" }
          : base
      ));
    } else {
      // Create new base
      const newBase = {
        id: bases.length + 1,
        name: data.name,
        badge: "COLEÇÃO",
        description: data.description,
        author: "Você",
        updatedAt: "Agora",
        filesCount: data.files.length,
      };
      setBases([newBase, ...bases]);
    }
  };

  const handleEditBase = (base: any) => {
    setEditingBase(base);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingBase(null);
  };

  return (
    <PageLayout maxWidth="xl">
      <PageHeader
        title="Arquivo de Conhecimento"
        subtitle={`${filteredBases.length} base${filteredBases.length !== 1 ? 's' : ''} de conhecimento disponível${filteredBases.length !== 1 ? 'is' : ''}`}
        actions={
          <PrimaryButton
            icon={<Plus className="w-4 h-4" />}
            size="md"
            onClick={onNavigateToCreate}
          >
            Criar Conhecimento
          </PrimaryButton>
        }
      />

      {/* Info Banner */}
      <div className="mb-6 bg-gradient-to-r from-teal-50 to-blue-50 border border-teal-200 rounded-xl p-6">
        <div className="flex gap-4 mb-6">
          <div className="w-12 h-12 bg-teal-500 rounded-xl flex items-center justify-center flex-shrink-0">
            <Database className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              O que são Bases de Conhecimento?
            </h3>
            <p className="text-sm text-gray-700">
              Bases de Conhecimento são coleções organizadas de informações que permitem ao assistente
              de IA acessar dados específicos do seu negócio. Você pode criar bases com documentos,
              manuais, guias, planilhas e outros arquivos relevantes.
            </p>
          </div>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white/80 rounded-lg p-4">
            <div className="text-center">
              <div className="w-10 h-10 bg-teal-500 rounded-lg flex items-center justify-center mx-auto mb-3">
                <span className="text-xl font-bold text-white">1</span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-1 text-sm">Criar Base</h4>
              <p className="text-xs text-gray-600">
                Clique em "Criar Conhecimento" e dê um nome descritivo à sua base
              </p>
            </div>
          </div>

          <div className="bg-white/80 rounded-lg p-4">
            <div className="text-center">
              <div className="w-10 h-10 bg-teal-500 rounded-lg flex items-center justify-center mx-auto mb-3">
                <span className="text-xl font-bold text-white">2</span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-1 text-sm">Adicionar Arquivos</h4>
              <p className="text-xs text-gray-600">
                Faça upload de documentos, PDFs, planilhas ou outros arquivos relevantes
              </p>
            </div>
          </div>

          <div className="bg-white/80 rounded-lg p-4">
            <div className="text-center">
              <div className="w-10 h-10 bg-teal-500 rounded-lg flex items-center justify-center mx-auto mb-3">
                <span className="text-xl font-bold text-white">3</span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-1 text-sm">Usar no Chat</h4>
              <p className="text-xs text-gray-600">
                Use 'r' no prompt para referenciar suas bases durante conversas
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="mb-6">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Pesquisar Conhecimento"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-lg text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
          />
        </div>
      </div>

      {/* Knowledge Bases Grid */}
      {filteredBases.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredBases.map((base) => (
            <Card key={base.id} padding="none" hover>
              <button 
                className="w-full p-5 text-left group"
                onClick={() => handleEditBase(base)}
              >
                <div className="space-y-4">
                  {/* Header */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="px-2 py-0.5 bg-teal-100 text-teal-700 text-xs font-semibold rounded">
                          {base.badge}
                        </span>
                      </div>
                      <h3 className="font-semibold text-gray-900 text-lg mb-1 group-hover:text-teal-600 transition-colors">
                        {base.name}
                      </h3>
                      <p className="text-sm text-gray-600 line-clamp-2">
                        {base.description}
                      </p>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        // Handle options
                      }}
                      className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                    >
                      <MoreVertical className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Metadata */}
                  <div className="pt-4 border-t border-gray-100 space-y-2">
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <User className="w-3.5 h-3.5" />
                      <span>Por {base.author}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2 text-gray-500">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>Atualizado há {base.updatedAt}</span>
                      </div>
                      <span className="text-gray-600 font-medium">
                        {base.filesCount} arquivos
                      </span>
                    </div>
                  </div>
                </div>
              </button>
            </Card>
          ))}
        </div>
      ) : (
        <Card padding="lg">
          <div className="text-center py-12">
            <Database className="w-12 h-12 mx-auto mb-4 text-gray-300" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Nenhuma base de conhecimento encontrada
            </h3>
            <p className="text-sm text-gray-500 mb-6">
              {searchQuery
                ? "Tente ajustar sua busca ou crie uma nova base de conhecimento"
                : "Comece criando sua primeira base de conhecimento"}
            </p>
            {!searchQuery && (
              <PrimaryButton
                icon={<Plus className="w-4 h-4" />}
                onClick={onNavigateToCreate}
              >
                Criar Primeira Base
              </PrimaryButton>
            )}
          </div>
        </Card>
      )}

      {/* Modal */}
      <KnowledgeBaseModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSave={handleCreateBase}
        editData={editingBase ? {
          name: editingBase.name,
          description: editingBase.description,
          files: Array.from({ length: editingBase.filesCount }, (_, i) => ({
            id: i + 1,
            name: `documento-${i + 1}.pdf`,
            size: `${Math.floor(Math.random() * 500 + 100)} KB`
          }))
        } : undefined}
      />
    </PageLayout>
  );
}