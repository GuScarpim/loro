import { useState } from "react";
import { PageLayout, PageHeader, Card } from "../components/khon/PageLayout";
import {
  Calendar,
  Clock,
  MapPin,
  Users,
  Building2,
  MessageSquare,
  ChevronRight,
  Search,
  Filter,
  Star,
} from "lucide-react";

interface Event {
  id: number;
  title: string;
  description: string;
  speaker: string;
  speakerRole: string;
  company: string;
  date: string;
  startTime: string;
  endTime: string;
  location: string;
  category: string;
  isFeatured: boolean;
}

export function ITForumCalendarPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedDay, setSelectedDay] = useState<string>("day1");

  const events: Event[] = [
    {
      id: 1,
      title: "IA Generativa: O Futuro da Inovação",
      description: "Descubra como a IA Generativa está revolucionando os negócios e criando novas oportunidades de mercado.",
      speaker: "Dr. Carlos Mendes",
      speakerRole: "Chief AI Officer",
      company: "TechCorp",
      date: "2025-03-15",
      startTime: "09:00",
      endTime: "10:00",
      location: "Auditório Principal - Sala A",
      category: "IA & Machine Learning",
      isFeatured: true,
    },
    {
      id: 2,
      title: "Segurança Cibernética em 2025",
      description: "Estratégias essenciais para proteger sua empresa contra ameaças emergentes.",
      speaker: "Ana Paula Silva",
      speakerRole: "Security Architect",
      company: "CyberSafe",
      date: "2025-03-15",
      startTime: "10:30",
      endTime: "11:30",
      location: "Auditório Principal - Sala B",
      category: "Segurança",
      isFeatured: false,
    },
    {
      id: 3,
      title: "Cloud Computing: Arquiteturas Escaláveis",
      description: "Melhores práticas para construir infraestruturas cloud robustas e eficientes.",
      speaker: "Roberto Oliveira",
      speakerRole: "Cloud Solutions Architect",
      company: "CloudTech",
      date: "2025-03-15",
      startTime: "14:00",
      endTime: "15:00",
      location: "Sala de Workshops - 201",
      category: "Cloud & DevOps",
      isFeatured: true,
    },
    {
      id: 4,
      title: "Transformação Digital: Cases de Sucesso",
      description: "Aprenda com empresas que transformaram seus negócios através da tecnologia.",
      speaker: "Marina Santos",
      speakerRole: "Digital Transformation Lead",
      company: "Digital Corp",
      date: "2025-03-15",
      startTime: "15:30",
      endTime: "16:30",
      location: "Auditório Principal - Sala A",
      category: "Negócios & Estratégia",
      isFeatured: false,
    },
    {
      id: 5,
      title: "Blockchain e Web3: Além das Criptomoedas",
      description: "Explore aplicações práticas de blockchain em diferentes indústrias.",
      speaker: "Paulo Henrique Costa",
      speakerRole: "Blockchain Specialist",
      company: "BlockChain Solutions",
      date: "2025-03-16",
      startTime: "09:30",
      endTime: "10:30",
      location: "Sala de Workshops - 102",
      category: "Blockchain & Web3",
      isFeatured: true,
    },
  ];

  const categories = [
    { value: "all", label: "Todas as Categorias" },
    { value: "IA & Machine Learning", label: "IA & Machine Learning" },
    { value: "Segurança", label: "Segurança" },
    { value: "Cloud & DevOps", label: "Cloud & DevOps" },
    { value: "Blockchain & Web3", label: "Blockchain & Web3" },
    { value: "Negócios & Estratégia", label: "Negócios & Estratégia" },
  ];

  const days = [
    { value: "day1", label: "Dia 1 - 15/03", date: "2025-03-15" },
    { value: "day2", label: "Dia 2 - 16/03", date: "2025-03-16" },
    { value: "day3", label: "Dia 3 - 17/03", date: "2025-03-17" },
  ];

  const filteredEvents = events.filter((event) => {
    const matchesSearch =
      event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.speaker.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.company.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || event.category === selectedCategory;
    const selectedDate = days.find((d) => d.value === selectedDay)?.date;
    const matchesDay = selectedDate ? event.date === selectedDate : true;
    return matchesSearch && matchesCategory && matchesDay;
  });

  const handleAskKhon = (event: Event) => {
    // Direciona para o chat com contexto do evento
    console.log(`Abrir chat do Khon.ai com contexto: ${event.title}`);
  };

  return (
    <PageLayout maxWidth="full">
      {/* Header */}
      <div className="mb-8">
        <PageHeader
          title="Calendário do Evento"
          subtitle="Confira a programação completa do IT Forum 2025"
        />
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <Card hover>
          <button className="w-full p-6 text-left group">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center group-hover:bg-teal-200 transition-colors">
                <MessageSquare className="w-6 h-6 text-teal-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-base font-semibold text-gray-900 mb-1">
                  Perguntar ao Khon.ai
                </h3>
                <p className="text-sm text-gray-600">
                  Tire dúvidas sobre o evento
                </p>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-teal-600 transition-colors" />
            </div>
          </button>
        </Card>

        <Card hover>
          <button className="w-full p-6 text-left group">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center group-hover:bg-purple-200 transition-colors">
                <Calendar className="w-6 h-6 text-purple-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-base font-semibold text-gray-900 mb-1">
                  Minha Agenda
                </h3>
                <p className="text-sm text-gray-600">
                  Eventos salvos e favoritos
                </p>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-purple-600 transition-colors" />
            </div>
          </button>
        </Card>

        <Card hover>
          <button className="w-full p-6 text-left group">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                <MapPin className="w-6 h-6 text-blue-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-base font-semibold text-gray-900 mb-1">
                  Mapa do Evento
                </h3>
                <p className="text-sm text-gray-600">
                  Encontre salas e stands
                </p>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 transition-colors" />
            </div>
          </button>
        </Card>
      </div>

      {/* Filters */}
      <Card className="mb-6">
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar eventos, palestrantes..."
                className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
              />
            </div>

            <select
              value={selectedDay}
              onChange={(e) => setSelectedDay(e.target.value)}
              className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
            >
              {days.map((day) => (
                <option key={day.value} value={day.value}>
                  {day.label}
                </option>
              ))}
            </select>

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

      {/* Events List */}
      <div className="space-y-4">
        {filteredEvents.map((event) => (
          <Card key={event.id} hover>
            <div className="p-6">
              <div className="flex items-start gap-6">
                {/* Time Column */}
                <div className="flex-shrink-0 text-center">
                  <div className="w-20 h-20 bg-teal-100 rounded-lg flex flex-col items-center justify-center">
                    <span className="text-2xl font-bold text-teal-600">
                      {event.startTime.split(":")[0]}
                    </span>
                    <span className="text-xs text-teal-600">
                      {event.startTime}
                    </span>
                  </div>
                  {event.isFeatured && (
                    <div className="mt-2">
                      <span className="inline-flex items-center gap-1 px-2 py-1 bg-yellow-100 text-yellow-700 text-xs font-medium rounded">
                        <Star className="w-3 h-3" />
                        Destaque
                      </span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        {event.title}
                      </h3>
                      <p className="text-sm text-gray-600 mb-3">
                        {event.description}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 mb-4">
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4" />
                      <span className="font-medium">{event.speaker}</span>
                      <span>· {event.speakerRole}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Building2 className="w-4 h-4" />
                      <span>{event.company}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      <span>
                        {event.startTime} - {event.endTime}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      <span>{event.location}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="px-3 py-1 bg-teal-50 text-teal-700 text-xs font-medium rounded-full">
                      {event.category}
                    </span>
                    <button
                      onClick={() => handleAskKhon(event)}
                      className="px-4 py-2 bg-teal-500 text-white rounded-lg text-sm font-medium hover:bg-teal-600 transition-colors flex items-center gap-2"
                    >
                      <MessageSquare className="w-4 h-4" />
                      Perguntar ao Khon.ai
                    </button>
                    <button className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
                      Adicionar à Agenda
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {filteredEvents.length === 0 && (
        <Card>
          <div className="p-12 text-center">
            <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Nenhum evento encontrado
            </h3>
            <p className="text-sm text-gray-600 mb-6">
              Tente ajustar os filtros ou buscar por outros termos
            </p>
          </div>
        </Card>
      )}
    </PageLayout>
  );
}
