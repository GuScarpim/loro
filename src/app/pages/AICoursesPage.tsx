import { useState } from "react";
import { PageLayout, PageHeader, Card } from "../components/khon/PageLayout";
import {
  GraduationCap,
  BookOpen,
  Play,
  Clock,
  CheckCircle,
  ChevronRight,
  Sparkles,
  Brain,
  Code,
  MessageSquare,
  Zap,
  Award,
  Lock,
  Users,
} from "lucide-react";

type CourseStatus = "locked" | "available" | "in-progress" | "completed";

interface Course {
  id: string;
  title: string;
  description: string;
  duration: string;
  lessons: number;
  status: CourseStatus;
  progress?: number;
  level: "Iniciante" | "Intermediário" | "Avançado";
  icon: React.ReactNode;
}

export function AICoursesPage() {
  const [selectedSection, setSelectedSection] = useState<number>(0);

  const sections = [
    {
      id: 0,
      title: "Treinamento Khon.ai",
      description: "Aprenda a usar todas as funcionalidades da plataforma Khon.ai",
      icon: <Sparkles className="w-6 h-6" />,
      color: "teal",
    },
    {
      id: 1,
      title: "Fundamentos de IA",
      description: "Aprenda os conceitos básicos de Inteligência Artificial",
      icon: <Brain className="w-6 h-6" />,
      color: "purple",
    },
    {
      id: 2,
      title: "Engenharia de Prompt",
      description: "Domine a arte de criar prompts efetivos",
      icon: <MessageSquare className="w-6 h-6" />,
      color: "teal",
    },
    {
      id: 3,
      title: "IA para Desenvolvedores",
      description: "Integre IA em suas aplicações",
      icon: <Code className="w-6 h-6" />,
      color: "blue",
    },
    {
      id: 4,
      title: "Casos de Uso Avançados",
      description: "Explore aplicações reais de IA",
      icon: <Zap className="w-6 h-6" />,
      color: "orange",
    },
  ];

  const coursesBySection: Record<number, Course[]> = {
    0: [
      {
        id: "khon-1",
        title: "Introdução ao Khon.ai",
        description: "Aprenda a usar a plataforma Khon.ai para criar assistentes de IA.",
        duration: "1h",
        lessons: 10,
        status: "completed",
        progress: 100,
        level: "Iniciante",
        icon: <Sparkles className="w-5 h-5" />,
      },
      {
        id: "khon-2",
        title: "Configuração de Ambientes",
        description: "Como configurar e personalizar seus ambientes de IA.",
        duration: "1h 15min",
        lessons: 12,
        status: "in-progress",
        progress: 45,
        level: "Iniciante",
        icon: <Sparkles className="w-5 h-5" />,
      },
      {
        id: "khon-3",
        title: "Integração com APIs",
        description: "Como integrar APIs da OpenAI, Anthropic e outras.",
        duration: "1h 10min",
        lessons: 13,
        status: "available",
        level: "Intermediário",
        icon: <Code className="w-5 h-5" />,
      },
      {
        id: "khon-4",
        title: "Fine-tuning e Customização de Modelos",
        description: "Adapte modelos para suas necessidades específicas.",
        duration: "2h 30min",
        lessons: 20,
        status: "locked",
        level: "Avançado",
        icon: <Sparkles className="w-5 h-5" />,
      },
    ],
    1: [
      {
        id: "fund-1",
        title: "Introdução à Inteligência Artificial",
        description: "O que é IA, Machine Learning e Deep Learning. História e evolução da IA.",
        duration: "45 min",
        lessons: 8,
        status: "completed",
        progress: 100,
        level: "Iniciante",
        icon: <BookOpen className="w-5 h-5" />,
      },
      {
        id: "fund-2",
        title: "Como Funcionam os Modelos de Linguagem",
        description: "Entenda a tecnologia por trás de GPT, Claude e outros LLMs.",
        duration: "1h 15min",
        lessons: 12,
        status: "in-progress",
        progress: 45,
        level: "Iniciante",
        icon: <Brain className="w-5 h-5" />,
      },
      {
        id: "fund-3",
        title: "Ética e Responsabilidade em IA",
        description: "Vieses, privacidade e uso responsável de IA.",
        duration: "50 min",
        lessons: 9,
        status: "available",
        level: "Iniciante",
        icon: <Award className="w-5 h-5" />,
      },
      {
        id: "fund-4",
        title: "O Futuro da Inteligência Artificial",
        description: "Tendências e o impacto da IA na sociedade e no trabalho.",
        duration: "40 min",
        lessons: 7,
        status: "locked",
        level: "Iniciante",
        icon: <Sparkles className="w-5 h-5" />,
      },
    ],
    2: [
      {
        id: "prompt-1",
        title: "Fundamentos de Prompt Engineering",
        description: "Aprenda as técnicas básicas para criar prompts efetivos.",
        duration: "1h",
        lessons: 10,
        status: "completed",
        progress: 100,
        level: "Iniciante",
        icon: <MessageSquare className="w-5 h-5" />,
      },
      {
        id: "prompt-2",
        title: "Técnicas Avançadas de Prompting",
        description: "Few-shot learning, Chain-of-Thought e outras técnicas avançadas.",
        duration: "1h 30min",
        lessons: 14,
        status: "in-progress",
        progress: 60,
        level: "Intermediário",
        icon: <Zap className="w-5 h-5" />,
      },
      {
        id: "prompt-3",
        title: "Prompts para Diferentes Casos de Uso",
        description: "Escrita criativa, análise de dados, código e mais.",
        duration: "1h 20min",
        lessons: 15,
        status: "available",
        level: "Intermediário",
        icon: <BookOpen className="w-5 h-5" />,
      },
      {
        id: "prompt-4",
        title: "Otimização e Debugging de Prompts",
        description: "Como iterar e melhorar seus prompts para resultados ideais.",
        duration: "55 min",
        lessons: 11,
        status: "locked",
        level: "Avançado",
        icon: <Code className="w-5 h-5" />,
      },
    ],
    3: [
      {
        id: "dev-1",
        title: "APIs de IA: Primeiros Passos",
        description: "Como integrar APIs da OpenAI, Anthropic e outras.",
        duration: "1h 10min",
        lessons: 13,
        status: "available",
        level: "Intermediário",
        icon: <Code className="w-5 h-5" />,
      },
      {
        id: "dev-2",
        title: "Construindo Chatbots Inteligentes",
        description: "Crie assistentes conversacionais com memória e contexto.",
        duration: "2h",
        lessons: 18,
        status: "available",
        level: "Intermediário",
        icon: <MessageSquare className="w-5 h-5" />,
      },
      {
        id: "dev-3",
        title: "RAG: Retrieval Augmented Generation",
        description: "Integre bases de conhecimento com LLMs.",
        duration: "1h 45min",
        lessons: 16,
        status: "locked",
        level: "Avançado",
        icon: <Brain className="w-5 h-5" />,
      },
      {
        id: "dev-4",
        title: "Fine-tuning e Customização de Modelos",
        description: "Adapte modelos para suas necessidades específicas.",
        duration: "2h 30min",
        lessons: 20,
        status: "locked",
        level: "Avançado",
        icon: <Sparkles className="w-5 h-5" />,
      },
    ],
    4: [
      {
        id: "use-1",
        title: "IA para Análise de Dados",
        description: "Use IA para extrair insights de grandes volumes de dados.",
        duration: "1h 30min",
        lessons: 14,
        status: "available",
        level: "Intermediário",
        icon: <BookOpen className="w-5 h-5" />,
      },
      {
        id: "use-2",
        title: "Automação de Processos com IA",
        description: "Automatize tarefas repetitivas usando assistentes de IA.",
        duration: "1h 15min",
        lessons: 12,
        status: "available",
        level: "Intermediário",
        icon: <Zap className="w-5 h-5" />,
      },
      {
        id: "use-3",
        title: "IA para Criação de Conteúdo",
        description: "Geração de textos, imagens e vídeos com IA.",
        duration: "1h 40min",
        lessons: 15,
        status: "locked",
        level: "Intermediário",
        icon: <Sparkles className="w-5 h-5" />,
      },
      {
        id: "use-4",
        title: "Casos de Sucesso Empresariais",
        description: "Aprenda com implementações reais de IA em empresas.",
        duration: "1h",
        lessons: 10,
        status: "locked",
        level: "Avançado",
        icon: <Award className="w-5 h-5" />,
      },
    ],
  };

  const getColorClasses = (color: string) => {
    const colors: Record<string, { bg: string; text: string; border: string }> = {
      purple: {
        bg: "bg-purple-50",
        text: "text-purple-600",
        border: "border-purple-200",
      },
      teal: {
        bg: "bg-teal-50",
        text: "text-teal-600",
        border: "border-teal-200",
      },
      blue: {
        bg: "bg-blue-50",
        text: "text-blue-600",
        border: "border-blue-200",
      },
      orange: {
        bg: "bg-orange-50",
        text: "text-orange-600",
        border: "border-orange-200",
      },
    };
    return colors[color];
  };

  const getStatusColor = (status: CourseStatus) => {
    switch (status) {
      case "completed":
        return "text-green-600";
      case "in-progress":
        return "text-teal-600";
      case "available":
        return "text-blue-600";
      case "locked":
        return "text-gray-400";
    }
  };

  const getStatusLabel = (status: CourseStatus) => {
    switch (status) {
      case "completed":
        return "Concluído";
      case "in-progress":
        return "Em Progresso";
      case "available":
        return "Disponível";
      case "locked":
        return "Bloqueado";
    }
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case "Iniciante":
        return "bg-green-100 text-green-700";
      case "Intermediário":
        return "bg-yellow-100 text-yellow-700";
      case "Avançado":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const selectedSectionData = sections[selectedSection];
  const courses = coursesBySection[selectedSection];

  return (
    <PageLayout maxWidth="full">
      {/* Header */}
      <div className="mb-8">
        <PageHeader
          title="Cursos de IA"
          subtitle="Aprenda a usar Inteligência Artificial do básico ao avançado"
        />
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <div className="p-5">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center">
                  <GraduationCap className="w-5 h-5 text-teal-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">16</p>
                  <p className="text-xs text-gray-600">Cursos Totais</p>
                </div>
              </div>
            </div>
          </Card>

          <Card>
            <div className="p-5">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">3</p>
                  <p className="text-xs text-gray-600">Concluídos</p>
                </div>
              </div>
            </div>
          </Card>

          <Card>
            <div className="p-5">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Play className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">2</p>
                  <p className="text-xs text-gray-600">Em Progresso</p>
                </div>
              </div>
            </div>
          </Card>

          <Card>
            <div className="p-5">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Clock className="w-5 h-5 text-purple-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">18h</p>
                  <p className="text-xs text-gray-600">Tempo Total</p>
                </div>
              </div>
            </div>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Seções - Sidebar */}
          <div className="lg:col-span-1 space-y-3">
            <h3 className="text-sm font-semibold text-gray-900 px-3">Seções</h3>
            {sections.map((section) => {
              const colors = getColorClasses(section.color);
              const isActive = selectedSection === section.id;

              return (
                <button
                  key={section.id}
                  onClick={() => setSelectedSection(section.id)}
                  className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                    isActive
                      ? `${colors.border} ${colors.bg}`
                      : "border-gray-200 bg-white hover:border-gray-300"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`w-10 h-10 ${
                        isActive ? colors.bg : "bg-gray-100"
                      } rounded-lg flex items-center justify-center flex-shrink-0`}
                    >
                      <div className={isActive ? colors.text : "text-gray-600"}>
                        {section.icon}
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-semibold text-gray-900 mb-1">
                        {section.title}
                      </h4>
                      <p className="text-xs text-gray-600 line-clamp-2">
                        {section.description}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Cursos - Main Content */}
          <div className="lg:col-span-3 space-y-4">
            <div className="flex items-center gap-3 mb-6">
              <div
                className={`w-12 h-12 ${
                  getColorClasses(selectedSectionData.color).bg
                } rounded-lg flex items-center justify-center`}
              >
                <div className={getColorClasses(selectedSectionData.color).text}>
                  {selectedSectionData.icon}
                </div>
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  {selectedSectionData.title}
                </h2>
                <p className="text-sm text-gray-600">
                  {selectedSectionData.description}
                </p>
              </div>
            </div>

            {courses.map((course) => (
              <Card key={course.id} hover={course.status !== "locked"}>
                <div
                  className={`p-6 ${
                    course.status === "locked" ? "opacity-60" : ""
                  }`}
                >
                  <div className="flex items-start gap-4">
                    {/* Icon */}
                    <div
                      className={`w-12 h-12 ${
                        course.status === "completed"
                          ? "bg-green-100"
                          : course.status === "in-progress"
                          ? "bg-teal-100"
                          : course.status === "available"
                          ? "bg-blue-100"
                          : "bg-gray-100"
                      } rounded-lg flex items-center justify-center flex-shrink-0`}
                    >
                      <div
                        className={
                          course.status === "completed"
                            ? "text-green-600"
                            : course.status === "in-progress"
                            ? "text-teal-600"
                            : course.status === "available"
                            ? "text-blue-600"
                            : "text-gray-400"
                        }
                      >
                        {course.status === "locked" ? (
                          <Lock className="w-5 h-5" />
                        ) : course.status === "completed" ? (
                          <CheckCircle className="w-5 h-5" />
                        ) : (
                          course.icon
                        )}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <div className="flex-1">
                          <h3 className="text-base font-semibold text-gray-900 mb-1">
                            {course.title}
                          </h3>
                          <p className="text-sm text-gray-600 mb-3">
                            {course.description}
                          </p>
                        </div>
                        <span
                          className={`px-3 py-1 ${getLevelColor(
                            course.level
                          )} text-xs font-medium rounded-full flex-shrink-0`}
                        >
                          {course.level}
                        </span>
                      </div>

                      <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          <span>{course.duration}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <BookOpen className="w-4 h-4" />
                          <span>{course.lessons} aulas</span>
                        </div>
                        <div className={`flex items-center gap-1 ${getStatusColor(course.status)} font-medium`}>
                          <span>{getStatusLabel(course.status)}</span>
                        </div>
                      </div>

                      {/* Progress Bar */}
                      {course.status === "in-progress" && course.progress && (
                        <div className="mb-3">
                          <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
                            <span>Progresso</span>
                            <span className="font-medium">{course.progress}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-teal-500 h-2 rounded-full transition-all"
                              style={{ width: `${course.progress}%` }}
                            />
                          </div>
                        </div>
                      )}

                      {/* Action Button */}
                      <button
                        disabled={course.status === "locked"}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                          course.status === "locked"
                            ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                            : course.status === "completed"
                            ? "bg-green-500 text-white hover:bg-green-600"
                            : course.status === "in-progress"
                            ? "bg-teal-500 text-white hover:bg-teal-600"
                            : "bg-blue-500 text-white hover:bg-blue-600"
                        }`}
                      >
                        {course.status === "locked" ? (
                          <>
                            <Lock className="w-4 h-4" />
                            Bloqueado
                          </>
                        ) : course.status === "completed" ? (
                          <>
                            <CheckCircle className="w-4 h-4" />
                            Revisar Curso
                          </>
                        ) : course.status === "in-progress" ? (
                          <>
                            <Play className="w-4 h-4" />
                            Continuar
                          </>
                        ) : (
                          <>
                            <Play className="w-4 h-4" />
                            Iniciar Curso
                          </>
                        )}
                        {course.status !== "locked" && (
                          <ChevronRight className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </PageLayout>
  );
}