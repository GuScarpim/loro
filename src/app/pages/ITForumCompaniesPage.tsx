import { useState } from "react";
import { PageLayout, PageHeader, Card } from "../components/khon/PageLayout";
import {
  Building2,
  Search,
  MapPin,
  Users,
  Globe,
  MessageSquare,
  ExternalLink,
  Linkedin,
  Tag,
  Star,
  Briefcase,
} from "lucide-react";

interface Company {
  id: number;
  name: string;
  description: string;
  category: string;
  booth: string;
  employees: string;
  founded: string;
  website: string;
  linkedin: string;
  products: string[];
  funFacts: string[];
  logo: string;
  isSponsor: boolean;
  sponsorLevel?: "platinum" | "gold" | "silver";
}

export function ITForumCompaniesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const companies: Company[] = [
    {
      id: 1,
      name: "TechCorp",
      description: "Líder global em soluções de IA e Machine Learning. Desenvolvemos tecnologias que transformam negócios e melhoram vidas.",
      category: "IA & Machine Learning",
      booth: "Stand A10",
      employees: "10.000+",
      founded: "2010",
      website: "https://techcorp.com",
      linkedin: "https://linkedin.com/company/techcorp",
      products: ["AI Platform", "ML Studio", "Data Analytics Suite"],
      funFacts: [
        "Pioneira em IA Generativa no Brasil",
        "Atende 500+ empresas Fortune 500",
        "Investiu R$ 1 bilhão em P&D em 2024",
      ],
      logo: "TC",
      isSponsor: true,
      sponsorLevel: "platinum",
    },
    {
      id: 2,
      name: "CyberSafe",
      description: "Especialista em segurança cibernética empresarial. Protegemos dados e infraestruturas críticas de organizações globais.",
      category: "Segurança",
      booth: "Stand B05",
      employees: "5.000+",
      founded: "2015",
      website: "https://cybersafe.com",
      linkedin: "https://linkedin.com/company/cybersafe",
      products: ["Threat Detection", "Security Operations Center", "Identity Management"],
      funFacts: [
        "Impediu mais de 1 milhão de ataques em 2024",
        "Certificações ISO 27001 e SOC 2",
        "Equipe de ethical hackers premiada",
      ],
      logo: "CS",
      isSponsor: true,
      sponsorLevel: "gold",
    },
    {
      id: 3,
      name: "CloudTech",
      description: "Provedora de soluções cloud nativas e serviços de migração. Facilitamos a transformação digital de empresas.",
      category: "Cloud Computing",
      booth: "Stand C12",
      employees: "8.000+",
      founded: "2012",
      website: "https://cloudtech.com",
      linkedin: "https://linkedin.com/company/cloudtech",
      products: ["Cloud Migration Tool", "Serverless Platform", "DevOps Suite"],
      funFacts: [
        "Migrou 10.000+ aplicações para cloud",
        "Partner Premier AWS, Azure e GCP",
        "SLA de 99.99% uptime",
      ],
      logo: "CT",
      isSponsor: true,
      sponsorLevel: "gold",
    },
    {
      id: 4,
      name: "Digital Corp",
      description: "Consultoria especializada em transformação digital e inovação. Ajudamos empresas a reimaginar seus negócios.",
      category: "Consultoria",
      booth: "Stand D08",
      employees: "3.000+",
      founded: "2018",
      website: "https://digitalcorp.com",
      linkedin: "https://linkedin.com/company/digitalcorp",
      products: ["Innovation Lab", "Digital Strategy", "Change Management"],
      funFacts: [
        "200+ projetos de transformação digital",
        "Equipe multidisciplinar de consultores",
        "Prêmio Best Digital Consulting 2024",
      ],
      logo: "DC",
      isSponsor: false,
    },
    {
      id: 5,
      name: "BlockChain Solutions",
      description: "Especialista em blockchain e Web3. Criamos soluções descentralizadas para diversos setores.",
      category: "Blockchain",
      booth: "Stand E15",
      employees: "500+",
      founded: "2017",
      website: "https://blockchainsolutions.com",
      linkedin: "https://linkedin.com/company/blockchainsolutions",
      products: ["DeFi Platform", "NFT Marketplace", "Smart Contract Studio"],
      funFacts: [
        "Primeira empresa de blockchain certificada no Brasil",
        "50+ projetos de tokenização",
        "Parceria com bancos e fintechs",
      ],
      logo: "BS",
      isSponsor: true,
      sponsorLevel: "silver",
    },
  ];

  const categories = [
    { value: "all", label: "Todas as Categorias" },
    { value: "IA & Machine Learning", label: "IA & Machine Learning" },
    { value: "Segurança", label: "Segurança" },
    { value: "Cloud Computing", label: "Cloud Computing" },
    { value: "Blockchain", label: "Blockchain" },
    { value: "Consultoria", label: "Consultoria" },
  ];

  const filteredCompanies = companies.filter((company) => {
    const matchesSearch =
      company.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      company.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || company.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getSponsorBadge = (level?: string) => {
    switch (level) {
      case "platinum":
        return (
          <span className="px-3 py-1 bg-gradient-to-r from-gray-400 to-gray-500 text-white text-xs font-bold rounded-full">
            PLATINUM SPONSOR
          </span>
        );
      case "gold":
        return (
          <span className="px-3 py-1 bg-gradient-to-r from-yellow-400 to-yellow-500 text-white text-xs font-bold rounded-full">
            GOLD SPONSOR
          </span>
        );
      case "silver":
        return (
          <span className="px-3 py-1 bg-gradient-to-r from-gray-300 to-gray-400 text-white text-xs font-bold rounded-full">
            SILVER SPONSOR
          </span>
        );
      default:
        return null;
    }
  };

  const handleAskKhon = (company: Company) => {
    console.log(`Abrir chat do Khon.ai com contexto: ${company.name}`);
  };

  return (
    <PageLayout maxWidth="full">
      {/* Header */}
      <div className="mb-8">
        <PageHeader
          title="Empresas IT Forum"
          subtitle="Conheça as empresas expositoras e patrocinadoras do evento"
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
                placeholder="Buscar empresas..."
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

      {/* Companies Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredCompanies.map((company) => (
          <Card key={company.id} hover>
            <div className="p-6">
              {/* Header */}
              <div className="flex items-start gap-4 mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <span className="text-xl font-bold text-white">
                    {company.logo}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {company.name}
                  </h3>
                  {company.isSponsor && getSponsorBadge(company.sponsorLevel)}
                </div>
              </div>

              {/* Description */}
              <p className="text-sm text-gray-700 mb-4 leading-relaxed">
                {company.description}
              </p>

              {/* Info Grid */}
              <div className="grid grid-cols-2 gap-4 mb-4 p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-xs text-gray-600 mb-1">Stand</p>
                  <p className="text-sm font-semibold text-gray-900 flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {company.booth}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-600 mb-1">Funcionários</p>
                  <p className="text-sm font-semibold text-gray-900 flex items-center gap-1">
                    <Users className="w-3 h-3" />
                    {company.employees}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-600 mb-1">Fundada em</p>
                  <p className="text-sm font-semibold text-gray-900">
                    {company.founded}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-600 mb-1">Categoria</p>
                  <p className="text-sm font-semibold text-gray-900 flex items-center gap-1">
                    <Tag className="w-3 h-3" />
                    {company.category}
                  </p>
                </div>
              </div>

              {/* Products */}
              <div className="mb-4">
                <p className="text-sm font-medium text-gray-900 mb-2 flex items-center gap-2">
                  <Briefcase className="w-4 h-4" />
                  Produtos & Serviços
                </p>
                <div className="flex flex-wrap gap-2">
                  {company.products.map((product, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-blue-50 text-blue-700 text-xs font-medium rounded-full"
                    >
                      {product}
                    </span>
                  ))}
                </div>
              </div>

              {/* Fun Facts */}
              <div className="mb-4 p-3 bg-purple-50 rounded-lg">
                <p className="text-xs font-semibold text-purple-900 mb-2">
                  ✨ Curiosidades
                </p>
                <ul className="space-y-1">
                  {company.funFacts.map((fact, index) => (
                    <li
                      key={index}
                      className="text-xs text-purple-800 flex items-start gap-2"
                    >
                      <span className="text-purple-500">•</span>
                      <span>{fact}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Links */}
              <div className="flex items-center gap-2 mb-4">
                <a
                  href={company.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors"
                  title="Website"
                >
                  <Globe className="w-4 h-4" />
                </a>
                <a
                  href={company.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors"
                  title="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <button
                  onClick={() => handleAskKhon(company)}
                  className="flex-1 px-4 py-2 bg-teal-500 text-white rounded-lg text-sm font-medium hover:bg-teal-600 transition-colors flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  Perguntar ao Khon.ai
                </button>
                <a
                  href={company.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors flex items-center gap-2"
                >
                  <ExternalLink className="w-4 h-4" />
                  Visitar Site
                </a>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {filteredCompanies.length === 0 && (
        <Card>
          <div className="p-12 text-center">
            <Building2 className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Nenhuma empresa encontrada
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
