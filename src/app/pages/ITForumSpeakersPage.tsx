import { useState } from "react";
import { PageLayout, PageHeader, Card } from "../components/khon/PageLayout";
import {
  Users,
  Linkedin,
  MessageSquare,
  Share2,
  Search,
  Star,
  Briefcase,
  Award,
  Globe,
  Twitter,
  Instagram,
} from "lucide-react";

interface Speaker {
  id: number;
  name: string;
  role: string;
  company: string;
  bio: string;
  avatar: string;
  expertise: string[];
  funFacts: string[];
  linkedin: string;
  twitter?: string;
  instagram?: string;
  website?: string;
  isFeatured: boolean;
  talks: number;
}

export function ITForumSpeakersPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedExpertise, setSelectedExpertise] = useState<string>("all");

  const speakers: Speaker[] = [
    {
      id: 1,
      name: "Dr. Carlos Mendes",
      role: "Chief AI Officer",
      company: "TechCorp",
      bio: "Líder em IA com mais de 15 anos de experiência desenvolvendo soluções inovadoras para Fortune 500. PhD em Machine Learning pela MIT.",
      avatar: "CM",
      expertise: ["IA", "Machine Learning", "Deep Learning"],
      funFacts: [
        "Publicou mais de 50 papers sobre IA",
        "Ex-pesquisador do Google Brain",
        "Maratonista nas horas vagas",
      ],
      linkedin: "https://linkedin.com/in/carlosmendes",
      twitter: "@carlosmendes",
      isFeatured: true,
      talks: 3,
    },
    {
      id: 2,
      name: "Ana Paula Silva",
      role: "Security Architect",
      company: "CyberSafe",
      bio: "Especialista em segurança cibernética com certificações CISSP e CEH. Lidera times de segurança em empresas globais há 10+ anos.",
      avatar: "AP",
      expertise: ["Segurança", "Cloud Security", "Ethical Hacking"],
      funFacts: [
        "Já impediu mais de 1000 ataques cibernéticos",
        "Mentora de mulheres em tech",
        "Adora fotografia de natureza",
      ],
      linkedin: "https://linkedin.com/in/anapaulasilva",
      instagram: "@anapaula_tech",
      isFeatured: true,
      talks: 2,
    },
    {
      id: 3,
      name: "Roberto Oliveira",
      role: "Cloud Solutions Architect",
      company: "CloudTech",
      bio: "Arquiteto cloud certificado AWS, Azure e GCP. Especialista em migração de aplicações legadas para arquiteturas modernas.",
      avatar: "RO",
      expertise: ["Cloud Computing", "DevOps", "Kubernetes"],
      funFacts: [
        "Migrou mais de 200 aplicações para cloud",
        "Contribuidor ativo de projetos open source",
        "Chef nas horas vagas",
      ],
      linkedin: "https://linkedin.com/in/robertooliveira",
      twitter: "@roberto_cloud",
      website: "https://robertocloud.com",
      isFeatured: false,
      talks: 2,
    },
    {
      id: 4,
      name: "Marina Santos",
      role: "Digital Transformation Lead",
      company: "Digital Corp",
      bio: "Executiva com experiência em transformação digital de grandes corporações. MBA pela Harvard Business School.",
      avatar: "MS",
      expertise: ["Transformação Digital", "Estratégia", "Inovação"],
      funFacts: [
        "Liderou transformação digital de 5 empresas Fortune 500",
        "TEDx speaker",
        "Pratica yoga diariamente",
      ],
      linkedin: "https://linkedin.com/in/marinasantos",
      isFeatured: true,
      talks: 2,
    },
    {
      id: 5,
      name: "Paulo Henrique Costa",
      role: "Blockchain Specialist",
      company: "BlockChain Solutions",
      bio: "Pioneer em blockchain no Brasil. Desenvolveu soluções para bancos, fintechs e governos usando tecnologia distribuída.",
      avatar: "PH",
      expertise: ["Blockchain", "Web3", "Smart Contracts"],
      funFacts: [
        "Primeiro brasileiro a falar sobre blockchain em 2012",
        "Criou 3 startups de crypto",
        "Guitarrista de rock",
      ],
      linkedin: "https://linkedin.com/in/paulocosta",
      twitter: "@paulo_blockchain",
      isFeatured: false,
      talks: 2,
    },
  ];

  const expertiseOptions = [
    { value: "all", label: "Todas as Especialidades" },
    { value: "IA", label: "IA & Machine Learning" },
    { value: "Segurança", label: "Segurança" },
    { value: "Cloud Computing", label: "Cloud Computing" },
    { value: "Blockchain", label: "Blockchain & Web3" },
    { value: "Transformação Digital", label: "Transformação Digital" },
  ];

  const filteredSpeakers = speakers.filter((speaker) => {
    const matchesSearch =
      speaker.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      speaker.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      speaker.role.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesExpertise =
      selectedExpertise === "all" ||
      speaker.expertise.some((exp) => exp.includes(selectedExpertise));
    return matchesSearch && matchesExpertise;
  });

  const handleShareQuestion = (speaker: Speaker) => {
    // Função para compartilhar questão no Khon.ai
    console.log(`Compartilhar questão sobre ${speaker.name} no Khon.ai`);
  };

  const handleAskKhon = (speaker: Speaker) => {
    // Direciona para o chat com contexto do palestrante
    console.log(`Abrir chat do Khon.ai com contexto: ${speaker.name}`);
  };

  return (
    <PageLayout maxWidth="full">
      {/* Header */}
      <div className="mb-8">
        <PageHeader
          title="Palestrantes"
          subtitle="Conheça os especialistas que compartilharão conhecimento no IT Forum 2025"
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
                placeholder="Buscar palestrantes..."
                className="w-full pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
              />
            </div>

            <select
              value={selectedExpertise}
              onChange={(e) => setSelectedExpertise(e.target.value)}
              className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500"
            >
              {expertiseOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </Card>

      {/* Speakers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredSpeakers.map((speaker) => (
          <Card key={speaker.id} hover>
            <div className="p-6">
              {/* Header */}
              <div className="flex items-start gap-4 mb-4">
                <div className="w-20 h-20 bg-gradient-to-br from-teal-500 to-teal-600 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl font-bold text-white">
                    {speaker.avatar}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h3 className="text-lg font-semibold text-gray-900">
                      {speaker.name}
                    </h3>
                    {speaker.isFeatured && (
                      <span className="inline-flex items-center gap-1 px-2 py-1 bg-yellow-100 text-yellow-700 text-xs font-medium rounded flex-shrink-0">
                        <Star className="w-3 h-3" />
                        Destaque
                      </span>
                    )}
                  </div>
                  <p className="text-sm font-medium text-teal-600 mb-1">
                    {speaker.role}
                  </p>
                  <p className="text-sm text-gray-600 flex items-center gap-1">
                    <Briefcase className="w-3 h-3" />
                    {speaker.company}
                  </p>
                </div>
              </div>

              {/* Bio */}
              <p className="text-sm text-gray-700 mb-4 leading-relaxed">
                {speaker.bio}
              </p>

              {/* Expertise */}
              <div className="mb-4">
                <div className="flex items-center gap-2 mb-2">
                  <Award className="w-4 h-4 text-gray-600" />
                  <span className="text-sm font-medium text-gray-900">
                    Especialidades
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {speaker.expertise.map((exp, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-teal-50 text-teal-700 text-xs font-medium rounded-full"
                    >
                      {exp}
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
                  {speaker.funFacts.map((fact, index) => (
                    <li key={index} className="text-xs text-purple-800 flex items-start gap-2">
                      <span className="text-purple-500">•</span>
                      <span>{fact}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Stats */}
              <div className="flex items-center gap-4 mb-4 text-sm text-gray-600">
                <span className="flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  {speaker.talks} palestras
                </span>
              </div>

              {/* Social Links */}
              <div className="flex items-center gap-2 mb-4">
                <a
                  href={speaker.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors"
                  title="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                {speaker.twitter && (
                  <a
                    href={`https://twitter.com/${speaker.twitter.replace("@", "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-sky-100 text-sky-600 rounded-lg hover:bg-sky-200 transition-colors"
                    title="Twitter"
                  >
                    <Twitter className="w-4 h-4" />
                  </a>
                )}
                {speaker.instagram && (
                  <a
                    href={`https://instagram.com/${speaker.instagram.replace("@", "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-pink-100 text-pink-600 rounded-lg hover:bg-pink-200 transition-colors"
                    title="Instagram"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                )}
                {speaker.website && (
                  <a
                    href={speaker.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors"
                    title="Website"
                  >
                    <Globe className="w-4 h-4" />
                  </a>
                )}
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <button
                  onClick={() => handleAskKhon(speaker)}
                  className="flex-1 px-4 py-2 bg-teal-500 text-white rounded-lg text-sm font-medium hover:bg-teal-600 transition-colors flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4" />
                  Perguntar ao Khon.ai
                </button>
                <button
                  onClick={() => handleShareQuestion(speaker)}
                  className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
                  title="Compartilhar questão"
                >
                  <Share2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {filteredSpeakers.length === 0 && (
        <Card>
          <div className="p-12 text-center">
            <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Nenhum palestrante encontrado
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
