import { useState } from "react";
import { PageLayout, PageHeader, Card } from "../components/khon/PageLayout";
import {
  Newspaper,
  Search,
  Tag,
  Clock,
  MessageSquare,
  ChevronRight,
  TrendingUp,
  Star,
  Eye,
  Share2,
} from "lucide-react";

interface News {
  id: number;
  title: string;
  summary: string;
  category: string;
  date: string;
  readTime: string;
  views: number;
  isFeatured: boolean;
  isBreaking: boolean;
  image: string;
  author: string;
}

export function ITForumNewsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const news: News[] = [
    {
      id: 1,
      title: "IT Forum 2025 anuncia recorde de público com mais de 15 mil inscritos",
      summary: "O evento bate recorde histórico e se consolida como o maior evento de tecnologia da América Latina. Expectativa é receber 20 mil visitantes nos 3 dias de evento.",
      category: "Evento",
      date: "2025-02-18",
      readTime: "3 min",
      views: 1250,
      isFeatured: true,
      isBreaking: true,
      image: "📰",
      author: "Equipe IT Forum",
    },
    {
      id: 2,
      title: "Confirmado: CEO da OpenAI fará palestra exclusiva no IT Forum",
      summary: "Sam Altman confirmou presença e falará sobre o futuro da IA Generativa e GPT-5. Palestra será no dia 16/03 às 10h no Auditório Principal.",
      category: "Palestrantes",
      date: "2025-02-17",
      readTime: "5 min",
      views: 3450,
      isFeatured: true,
      isBreaking: true,
      image: "🎤",
      author: "Redação IT Forum",
    },
    {
      id: 3,
      title: "Google Cloud anuncia partnership platinum do IT Forum 2025",
      summary: "Google Cloud se junta como patrocinador platinum e trará demonstrações exclusivas de suas soluções de IA e cloud computing.",
      category: "Patrocinadores",
      date: "2025-02-16",
      readTime: "4 min",
      views: 890,
      isFeatured: true,
      isBreaking: false,
      image: "🤝",
      author: "Comunicação IT Forum",
    },
    {
      id: 4,
      title: "Workshops hands-on: últimas vagas disponíveis",
      summary: "Os workshops práticos de IA, Kubernetes e Blockchain estão com vagas limitadas. Inscreva-se antes que esgotem!",
      category: "Workshops",
      date: "2025-02-15",
      readTime: "2 min",
      views: 654,
      isFeatured: false,
      isBreaking: false,
      image: "💻",
      author: "Equipe IT Forum",
    },
    {
      id: 5,
      title: "Networking Lounge: novo espaço para conexões profissionais",
      summary: "IT Forum estreia lounge exclusivo para networking com área de coworking, coffee premium e sessões de speed networking.",
      category: "Infraestrutura",
      date: "2025-02-14",
      readTime: "3 min",
      views: 432,
      isFeatured: false,
      isBreaking: false,
      image: "☕",
      author: "Redação IT Forum",
    },
    {
      id: 6,
      title: "Startup Competition: prêmio de R$ 100 mil para melhor solução de IA",
      summary: "Competição de startups premiará a melhor solução inovadora de IA. Inscrições abertas até 01/03.",
      category: "Competições",
      date: "2025-02-13",
      readTime: "4 min",
      views: 1120,
      isFeatured: true,
      isBreaking: false,
      image: "🏆",
      author: "Organização IT Forum",
    },
    {
      id: 7,
      title: "App oficial do IT Forum disponível para download",
      summary: "Baixe o app oficial e tenha acesso à programação, mapa interativo, networking e muito mais na palma da sua mão.",
      category: "Tecnologia",
      date: "2025-02-12",
      readTime: "2 min",
      views: 2340,
      isFeatured: false,
      isBreaking: false,
      image: "📱",
      author: "Tech Team IT Forum",
    },
    {
      id: 8,
      title: "Credenciamento antecipado: evite filas no dia do evento",
      summary: "Faça seu credenciamento online e retire seu crachá com prioridade. Credenciamento presencial abre às 8h.",
      category: "Evento",
      date: "2025-02-11",
      readTime: "2 min",
      views: 567,
      isFeatured: false,
      isBreaking: false,
      image: "🎫",
      author: "Atendimento IT Forum",
    },
  ];

  const categories = [
    { value: "all", label: "Todas as Categorias" },
    { value: "Evento", label: "Evento" },
    { value: "Palestrantes", label: "Palestrantes" },
    { value: "Patrocinadores", label: "Patrocinadores" },
    { value: "Workshops", label: "Workshops" },
    { value: "Infraestrutura", label: "Infraestrutura" },
    { value: "Competições", label: "Competições" },
    { value: "Tecnologia", label: "Tecnologia" },
  ];

  const filteredNews = news.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.summary.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const featuredNews = filteredNews.filter((item) => item.isFeatured);
  const regularNews = filteredNews.filter((item) => !item.isFeatured);

  const handleAskKhon = (newsItem: News) => {
    console.log(`Abrir chat do Khon.ai com contexto: ${newsItem.title}`);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <PageLayout maxWidth="full">
      {/* Header */}
      <div className="mb-8">
        <PageHeader
          title="Notícias IT Forum"
          subtitle="Fique por dentro das últimas novidades e destaques do evento"
        />
      </div>

      {/* Filters */}
      <Card className="mb-6">
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar notícias..."
                className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
              />
            </div>

            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
            >
              {categories.map((category) => (
                <option key={category.value} value={category.value}>
                  {category.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </Card>

      {/* Featured News */}
      {featuredNews.length > 0 && (
        <div className="mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Star className="w-5 h-5 text-yellow-500" />
            Destaques
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {featuredNews.map((item) => (
              <Card key={item.id} hover>
                <div className="p-6">
                  {/* Badge */}
                  <div className="flex items-center gap-2 mb-4">
                    {item.isBreaking && (
                      <span className="px-3 py-1 bg-red-100 text-red-700 text-xs font-bold rounded-full flex items-center gap-1">
                        <TrendingUp className="w-3 h-3" />
                        BREAKING NEWS
                      </span>
                    )}
                    <span className="px-3 py-1 bg-teal-100 text-teal-700 text-xs font-medium rounded-full">
                      {item.category}
                    </span>
                  </div>

                  {/* Icon */}
                  <div className="text-4xl mb-4">{item.image}</div>

                  {/* Content */}
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-700 mb-4 leading-relaxed">
                    {item.summary}
                  </p>

                  {/* Meta */}
                  <div className="flex flex-wrap items-center gap-4 text-xs text-gray-600 mb-4">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {formatDate(item.date)}
                    </span>
                    <span className="flex items-center gap-1">
                      <Eye className="w-3 h-3" />
                      {item.views.toLocaleString()} visualizações
                    </span>
                    <span>{item.readTime} de leitura</span>
                  </div>

                  {/* Author */}
                  <p className="text-xs text-gray-600 mb-4">Por {item.author}</p>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleAskKhon(item)}
                      className="flex-1 px-4 py-2 bg-teal-500 text-white rounded-lg text-sm font-medium hover:bg-teal-600 transition-colors flex items-center justify-center gap-2"
                    >
                      <MessageSquare className="w-4 h-4" />
                      Perguntar ao Khon.ai
                    </button>
                    <button className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
                      <Share2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Regular News */}
      {regularNews.length > 0 && (
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Newspaper className="w-5 h-5 text-gray-600" />
            Todas as Notícias
          </h2>
          <div className="space-y-4">
            {regularNews.map((item) => (
              <Card key={item.id} hover>
                <div className="p-6">
                  <div className="flex items-start gap-6">
                    {/* Icon */}
                    <div className="flex-shrink-0 w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center text-3xl">
                      {item.image}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded-full">
                              {item.category}
                            </span>
                            <span className="text-xs text-gray-600">
                              {formatDate(item.date)}
                            </span>
                          </div>
                          <h3 className="text-base font-semibold text-gray-900 mb-2">
                            {item.title}
                          </h3>
                          <p className="text-sm text-gray-700 mb-3">
                            {item.summary}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4 text-xs text-gray-600">
                          <span className="flex items-center gap-1">
                            <Eye className="w-3 h-3" />
                            {item.views.toLocaleString()}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {item.readTime}
                          </span>
                          <span>Por {item.author}</span>
                        </div>

                        <div className="flex gap-2">
                          <button
                            onClick={() => handleAskKhon(item)}
                            className="px-4 py-2 bg-teal-500 text-white rounded-lg text-sm font-medium hover:bg-teal-600 transition-colors flex items-center gap-2"
                          >
                            <MessageSquare className="w-4 h-4" />
                            Perguntar ao Khon.ai
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {filteredNews.length === 0 && (
        <Card>
          <div className="p-12 text-center">
            <Newspaper className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Nenhuma notícia encontrada
            </h3>
            <p className="text-sm text-gray-600">
              Tente ajustar os filtros ou buscar por outros termos
            </p>
          </div>
        </Card>
      )}
    </PageLayout>
  );
}
