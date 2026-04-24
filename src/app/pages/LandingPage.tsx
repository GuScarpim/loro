import React from "react";
import {
  Shield, Lock, Eye, CheckCircle2, Mail, BarChart3, Globe, X, Check
} from "lucide-react";

const CONTACT_MAILTO = "mailto:contato@overlabs.com";
const PRIMARY_COLOR = "#00BFB3";
const logoKhon = new URL("../../assets/logo_Khon LP-01-02.png", import.meta.url).href;
const logoOverlabs = new URL("../../assets/Overlabs_logo V2-05.png", import.meta.url).href;
const logoGpt = new URL("../../assets/Logo_GPT.png", import.meta.url).href;
const logoClaude = new URL("../../assets/Logo_Cloude.png", import.meta.url).href;
const logoGemini = new URL("../../assets/Logo_Gemini.png", import.meta.url).href;
const logoLlama = new URL("../../assets/Logo_Llama.png", import.meta.url).href;

const pyramidLayers = [
  {
    label: "Eficiência",
    detail: "Automação",
    side: "Interface / Agentes eficientes (Head Count)",
    width: "w-[45%]",
    gradient: "from-[#00BFB3] to-[#2A6E77]"
  },
  {
    label: "Produtividade",
    detail: "Ferramentas",
    side: "Multi LLM / Tools / Busca híbrida",
    width: "w-[62%]",
    gradient: "from-[#00BFB3] to-[#944281]"
  },
  {
    label: "Segurança",
    detail: "Proteção de dados",
    side: "Guardrails / Integrações externas",
    width: "w-[79%]",
    gradient: "from-[#00BFB3] to-[#E5906E]"
  },
  {
    label: "Governança",
    detail: "Auditoria",
    side: "Observabilidade / Métricas / Tokens",
    width: "w-[96%]",
    gradient: "from-[#00BFB3] to-[#8BDA61]"
  }
];

function PyramidSection() {
  return (
    <section className="py-24 px-6 bg-black relative overflow-hidden">
      <div
        className="absolute top-1/2 left-1/2 h-[620px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[200px] opacity-10"
        style={{ backgroundColor: PRIMARY_COLOR }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-[1fr_0.9fr] gap-14 items-center">
          <div className="relative">
            <div className="flex flex-col items-center gap-3">
              {pyramidLayers.map((layer) => (
                <div key={layer.label} className="grid w-full grid-cols-[1fr] items-center gap-4 md:grid-cols-[1fr_260px]">
                  <div
                    className={`${layer.width} mx-auto min-h-20 bg-gradient-to-r ${layer.gradient} px-6 py-4 text-center shadow-2xl`}
                    style={{ clipPath: "polygon(12% 0, 88% 0, 100% 100%, 0 100%)" }}
                  >
                    <div
                      className="text-lg font-bold uppercase text-white"
                      style={{ fontFamily: "'Outfit', sans-serif" }}
                    >
                      {layer.label}
                    </div>
                    <div
                      className="text-sm font-semibold uppercase text-white/90"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    >
                      {layer.detail}
                    </div>
                  </div>

                  <div
                    className="rounded-lg border border-gray-800 bg-gray-950/80 px-4 py-3 text-center text-sm text-gray-300 md:text-left"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    {layer.side}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2
              className="text-3xl md:text-5xl font-bold text-white mb-6"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Segurança e Sistema
              <br />
              <span className="text-[#00BFB3]">De camadas e resultados</span>
            </h2>
            <p
              className="text-xl text-gray-400 mb-8 leading-relaxed"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Arquitetura enterprise com múltiplas camadas de proteção.
              Cada interação passa por validação, governança e auditoria antes de chegar ao usuário.
            </p>
            <ul className="space-y-4">
              {[
                "PII Masking automático detecta e protege dados sensíveis",
                "Guardrails configuráveis por área e caso de uso",
                "Jailbreak detection bloqueia tentativas de manipulação",
                "Content moderation em tempo real",
                "Logs completos com rastreabilidade total"
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-gray-300"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  <CheckCircle2 className="w-5 h-5 text-[#00BFB3] flex-shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function LandingPage() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-black text-white">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
        {/* Gradient background with glow effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#00BFB3] via-[#0A1628] to-black opacity-90" />

        {/* Radial glow effect */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-[#00BFB3] rounded-full blur-[150px] opacity-30" />

        {/* Grid pattern */}
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(0, 191, 179, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 191, 179, 0.05) 1px, transparent 1px)`,
          backgroundSize: '80px 80px'
        }} />

        <div className="relative z-10 max-w-7xl mx-auto w-full">
          {/* Logo */}
          <div className="flex items-center justify-center mb-12">
            <img
              src={logoKhon}
              alt="KHON.AI"
              className="h-24 md:h-38 w-auto max-w-full"
            />
          </div>

          {/* Main Headline */}
          <div className="text-center mb-12">
            <h1
              className="mx-auto mb-6 max-w-5xl px-1 text-2xl font-bold leading-tight text-white sm:text-4xl md:text-7xl"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Sua empresa usa IA
              <span className="hidden sm:inline"> com</span>
              <br />
              <span className="text-[#00BFB3]">
                <span className="sm:hidden">
                  com segurança e
                  <br />
                  compliance?
                </span>
                <span className="hidden sm:inline">segurança e compliance?</span>
              </span>
            </h1>

            <p
              className="mx-auto max-w-[22rem] text-base leading-relaxed text-gray-300 sm:max-w-5xl sm:text-lg md:text-2xl"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              O Khon.ai elimina esse perigo. Entrega IA privada, segura e com governança, com foco em observabilidade e FinOps. Além de oferecer acesso simultâneo aos melhores modelos de IA do mercado.
            </p>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
            <a
              href={CONTACT_MAILTO}
              className="px-10 py-5 border-2 border-[#00BFB3] text-[#00BFB3] font-bold rounded-full hover:bg-[#00BFB3] hover:text-black transition-all duration-300 text-lg"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Agendar Demo
            </a>
          </div>
        </div>
      </section>

      {/* Seus colaboradores já usam IA */}
      <section className="py-24 px-6 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2
              className="text-3xl md:text-5xl font-bold text-white mb-6"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Seus colaboradores já usam IA
            </h2>
            <p
              className="text-xl text-gray-400 max-w-3xl mx-auto"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              O problema é que você não tem controle, visibilidade ou segurança
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Shield className="w-12 h-12" />,
                title: "Dados vazando",
                description: "Informações confidenciais sendo enviadas para IAs públicas sem controle."
              },
              {
                icon: <Eye className="w-12 h-12" />,
                title: "Shadow AI",
                description: "Uso não autorizado em toda empresa. Você não sabe quem usa ou o quê compartilha."
              },
              {
                icon: <Lock className="w-12 h-12" />,
                title: "Compliance em risco",
                description: "Impossível auditar decisões. LGPD e regulamentações sendo violadas."
              }
            ].map((item, index) => (
              <div
                key={index}
                className="p-8 bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-2xl hover:border-[#00BFB3] transition-all duration-300"
              >
                <div className="text-[#00BFB3] mb-6">{item.icon}</div>
                <h3
                  className="text-2xl font-bold text-white mb-4"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  {item.title}
                </h3>
                <p
                  className="text-gray-400 leading-relaxed"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PyramidSection />

      {/* Comece a Explorar */}
      <section className="py-24 px-6 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "GOVERNANÇA",
                subtitle: "& AUDITORIA",
                color: "from-[#00BFB3] to-[#8BDA61]",
                description: "Base de tudo. Observabilidade, métricas e controle de tokens desde o primeiro acesso."
              },
              {
                title: "SEGURANÇA &",
                subtitle: "PROTEÇÃO DE DADOS",
                color: "from-[#00BFB3] to-[#E5906E]",
                description: "Guardrails, integrações externas seguras e proteção ativa de informações sensíveis."
              },
              {
                title: "PRODUTIVIDADE",
                subtitle: "& FERRAMENTAS",
                color: "from-[#00BFB3] to-[#944281]",
                description: "Multi-LLM, busca híbrida e ferramentas para maximizar o resultado de cada interação."
              },
              {
                title: "EFICIÊNCIA",
                subtitle: "& AUTOMAÇÃO",
                color: "from-[#00BFB3] to-[#2A6E77]",
                description: "Interface inteligente e agentes autônomos que reduzem headcount operacional."
              }
            ].map((card, index) => (
              <div
                key={index}
                className={`p-8 bg-gradient-to-br ${card.color} rounded-2xl shadow-xl hover:scale-105 transition-transform duration-300`}
              >
                <h3
                  className="text-xl font-bold text-white mb-1 uppercase tracking-wide"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  {card.title}
                </h3>
                <h4
                  className="text-lg font-semibold text-white/90 mb-6 uppercase tracking-wide"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  {card.subtitle}
                </h4>
                <p
                  className="text-white/90 leading-relaxed text-sm"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Melhores LLMs do mercado */}
      <section className="py-24 px-6 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2
              className="text-3xl md:text-5xl font-bold text-white mb-6"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              O Khon.ai já vem com as melhores LLMs do mercado
            </h2>
            <p
              className="text-xl text-gray-400"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              Acesso unificado aos principais modelos de IA do mundo
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {/* OpenAI */}
            <div className="group p-8 bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-2xl flex flex-col items-center justify-center hover:border-[#10A37F] transition-all duration-300 hover:scale-105">
              <div className="mb-6 relative flex items-center justify-center">
                <img
                  src={logoGpt}
                  alt="OpenAI"
                  className="h-20 w-20 object-contain group-hover:scale-110 transition-transform"
                />
              </div>
              <div className="text-center">
                <div
                  className="text-2xl font-bold text-white mb-2"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  GPT-4
                </div>
                <div
                  className="text-sm text-gray-500 group-hover:text-[#10A37F] transition-colors"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  OpenAI
                </div>
              </div>
            </div>

            {/* Anthropic/Claude */}
            <div className="group p-8 bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-2xl flex flex-col items-center justify-center hover:border-[#D97757] transition-all duration-300 hover:scale-105">
              <div className="mb-6 relative flex items-center justify-center">
                <img
                  src={logoClaude}
                  alt="Anthropic Claude"
                  className="h-20 w-20 object-contain group-hover:scale-110 transition-transform"
                />
              </div>
              <div className="text-center">
                <div
                  className="text-2xl font-bold text-white mb-2"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  Claude
                </div>
                <div
                  className="text-sm text-gray-500 group-hover:text-[#D97757] transition-colors"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  Anthropic
                </div>
              </div>
            </div>

            {/* Google/Gemini */}
            <div className="group p-8 bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-2xl flex flex-col items-center justify-center hover:border-[#4285F4] transition-all duration-300 hover:scale-105">
              <div className="mb-6 relative flex items-center justify-center">
                <img
                  src={logoGemini}
                  alt="Google Gemini"
                  className="h-20 w-20 object-contain group-hover:scale-110 transition-transform"
                />
              </div>
              <div className="text-center">
                <div
                  className="text-2xl font-bold text-white mb-2"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  Gemini
                </div>
                <div
                  className="text-sm text-gray-500 group-hover:text-[#4285F4] transition-colors"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  Google
                </div>
              </div>
            </div>

            {/* Meta/Llama */}
            <div className="group p-8 bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-2xl flex flex-col items-center justify-center hover:border-[#0866FF] transition-all duration-300 hover:scale-105">
              <div className="mb-6 relative flex items-center justify-center">
                <img
                  src={logoLlama}
                  alt="Meta Llama"
                  className="h-20 w-20 object-contain group-hover:scale-110 transition-transform"
                />
              </div>
              <div className="text-center">
                <div
                  className="text-2xl font-bold text-white mb-2"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  Llama
                </div>
                <div
                  className="text-sm text-gray-500 group-hover:text-[#0866FF] transition-colors"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  Meta
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Como o KHON.AI funciona */}
      <section className="py-24 px-6 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2
              className="text-3xl md:text-5xl font-bold text-white mb-6"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Como o KHON.AI funciona
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Centralização",
                description: "Colaboradores acessam uma única plataforma para todas necessidades de IA.",
                icon: <Globe className="w-10 h-10" />
              },
              {
                step: "02",
                title: "Governança",
                description: "Camada de segurança valida, filtra e protege cada interação automaticamente.",
                icon: <Shield className="w-10 h-10" />
              },
              {
                step: "03",
                title: "Observabilidade",
                description: "Analytics completo, auditoria e controle de custos em tempo real.",
                icon: <BarChart3 className="w-10 h-10" />
              }
            ].map((step, index) => (
              <div
                key={index}
                className="relative p-8 bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-2xl hover:border-[#00BFB3] transition-all duration-300"
              >
                <div
                  className="text-4xl md:text-6xl font-bold text-[#00BFB3] opacity-20 absolute top-4 right-4"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  {step.step}
                </div>
                <div className="text-[#00BFB3] mb-6">{step.icon}</div>
                <h3
                  className="text-2xl font-bold text-white mb-4"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  {step.title}
                </h3>
                <p
                  className="text-gray-400 leading-relaxed"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Uma plataforma que moderna tudo */}
      <section className="py-24 px-6 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2
              className="text-3xl md:text-5xl font-bold text-white mb-6"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Uma plataforma que moderniza tudo
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "Multi-LLM Orchestration",
                description: "Acesso a GPT-4, Claude, Gemini, Llama em uma única interface. Escolha o melhor modelo para cada caso de uso.",
                gradient: "from-cyan-900 to-cyan-950"
              },
              {
                title: "RAG Empresarial",
                description: "Integre conhecimento interno da empresa. Respostas baseadas em documentos, wikis e bases proprietárias.",
                gradient: "from-purple-900 to-purple-950"
              },
              {
                title: "Agentes Inteligentes",
                description: "Assistentes especializados por área. Automação de processos repetitivos com IA contextual.",
                gradient: "from-emerald-900 to-emerald-950"
              },
              {
                title: "Governança Completa",
                description: "Guardrails, PII masking, content moderation. Controle total sobre o que a IA pode ou não fazer.",
                gradient: "from-orange-900 to-orange-950"
              }
            ].map((feature, index) => (
              <div
                key={index}
                className={`p-8 bg-gradient-to-br ${feature.gradient} border border-gray-800 rounded-2xl hover:scale-105 transition-transform duration-300`}
              >
                <h3
                  className="text-2xl font-bold text-white mb-4"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  {feature.title}
                </h3>
                <p
                  className="text-gray-300 leading-relaxed"
                  style={{ fontFamily: "'DM Sans', sans-serif" }}
                >
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Business CTA */}
      <section className="py-24 px-6 bg-[#0A0A0A]">
        <div className="max-w-5xl mx-auto text-center">
          <h2
            className="text-3xl md:text-5xl font-bold text-white mb-6"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            O futuro do seu negócio começa hoje
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {/* KHON.AI */}
            <div className="p-8 bg-gradient-to-br from-cyan-900/20 to-cyan-950/20 border-2 border-[#00D9B4] rounded-2xl">
              <h3
                className="text-3xl font-bold text-[#00D9B4] mb-8 text-center"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                KHON.AI
              </h3>
              <ul className="space-y-4">
                {[
                  "Dados seguros e privados",
                  "Governança configurável",
                  "Auditoria completa",
                  "Controle de custos",
                  "Multi-LLM",
                  "RAG empresarial",
                  "Compliance LGPD",
                  "Suporte enterprise"
                ].map((item, index) => (
                  <li
                    key={index}
                    className="flex items-center gap-3 text-white"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    <Check className="w-5 h-5 text-[#00D9B4] flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* IA Pública */}
            <div className="p-8 bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-2xl">
              <h3
                className="text-3xl font-bold text-gray-500 mb-8 text-center"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                IA Pública
              </h3>
              <ul className="space-y-4">
                {[
                  "Dados vazam para servidores públicos",
                  "Sem governança",
                  "Impossível auditar",
                  "Custos invisíveis",
                  "Vendor lock-in",
                  "Sem dados internos",
                  "Alto risco regulatório",
                  "Suporte genérico"
                ].map((item, index) => (
                  <li
                    key={index}
                    className="flex items-center gap-3 text-gray-500"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    <X className="w-5 h-5 text-red-500 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 px-6 bg-gradient-to-br from-[#00BFB3] via-[#0A1628] to-black relative overflow-hidden">
        {/* Radial glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-[#00BFB3] rounded-full blur-[150px] opacity-20" />

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <h2
            className="text-4xl md:text-6xl font-bold text-white mb-8"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            Pronto para transformar
            <br />
            <span className="text-[#00BFB3]">o uso de IA na sua empresa?</span>
          </h2>

          <p
            className="text-2xl text-gray-300 mb-12 max-w-3xl mx-auto"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Empresas que implementam governança de IA agora terão anos de vantagem competitiva
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={CONTACT_MAILTO}
              className="px-10 py-5 border-2 border-white text-white font-bold rounded-full hover:bg-white hover:text-black transition-all duration-300 text-lg"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Falar com Especialista
            </a>
          </div>

          <div className="mt-16 flex items-center justify-center gap-2 text-gray-400">
            <Mail className="w-5 h-5" />
            <a
              href={CONTACT_MAILTO}
              className="text-gray-300 hover:text-white transition-colors"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              contato@overlabs.com
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-6 bg-black border-t border-gray-900">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-center mb-8">
            <img
              src={logoKhon}
              alt="KHON.AI"
              className="h-16 w-auto"
            />
          </div>

          <p
            className="text-center text-gray-500 mb-10 max-w-2xl mx-auto"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            KHON.AI é uma solução desenvolvida pela <span className="text-gray-300 font-semibold">Overlabs</span> para uso corporativo de inteligência artificial com segurança e governança.
          </p>

          <div className="flex items-center justify-center mb-10 pb-10 border-b border-gray-900">
            <a href="https://www.overlabs.com" target="_blank" rel="noreferrer" aria-label="Overlabs">
              <img
                src={logoOverlabs}
                alt="Overlabs"
                className="h-8 md:h-10 w-auto max-w-[220px]"
              />
            </a>
          </div>

          <p
            className="text-center text-sm text-gray-600"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            © 2026 Overlabs. Todos os direitos reservados.
          </p>
        </div>
      </footer>

      {/* CSS Animations */}
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        html {
          scroll-behavior: smooth;
        }

        /* Custom scrollbar */
        ::-webkit-scrollbar {
          width: 10px;
        }

        ::-webkit-scrollbar-track {
          background: #0A0A0A;
        }

        ::-webkit-scrollbar-thumb {
          background: #00BFB3;
          border-radius: 5px;
        }

        ::-webkit-scrollbar-thumb:hover {
          background: #31E6D8;
        }
      `}</style>
    </div>
  );
}
