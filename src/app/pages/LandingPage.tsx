import React from "react";
import {
  Shield, Lock, Eye, DollarSign, Zap, Database, Bot, CheckCircle2, X,
  ArrowRight, ExternalLink, Mail, Sparkles, Layers, Brain, Code,
  FileText, Users, BarChart3, Settings, Globe, Cpu, Cloud,
  Check, Minus
} from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

const logoKhon = new URL("../../assets/logo_branco.png", import.meta.url).href;
const logoGpt = new URL("../../assets/Logo_GPT.png", import.meta.url).href;
const logoClaude = new URL("../../assets/Logo_Cloude.png", import.meta.url).href;
const logoGemini = new URL("../../assets/Logo_Gemini.png", import.meta.url).href;
const logoLlama = new URL("../../assets/Logo_Llama.png", import.meta.url).href;

export function LandingPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
        {/* Gradient background with glow effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#00D9B4] via-[#0A1628] to-black opacity-90" />

        {/* Radial glow effect */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-[#00D9B4] rounded-full blur-[150px] opacity-30" />

        {/* Grid pattern */}
        <div className="absolute inset-0" style={{
          backgroundImage: `linear-gradient(rgba(0, 217, 180, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 217, 180, 0.05) 1px, transparent 1px)`,
          backgroundSize: '80px 80px'
        }} />

        <div className="relative z-10 max-w-7xl mx-auto w-full">
          {/* Logo */}
          <div className="flex items-center justify-center mb-12">
            <img
              src={logoKhon}
              alt="KHON.AI"
              className="h-20 w-auto"
            />
          </div>

          {/* Main Headline */}
          <div className="text-center mb-12">
            <h1
              className="text-7xl font-bold text-white mb-6 leading-tight max-w-5xl mx-auto"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Sua empresa usa IA com
              <br />
              <span className="text-[#00D9B4]">segurança e compliance?</span>
            </h1>

            <p
              className="text-2xl text-gray-300 max-w-5xl mx-auto leading-relaxed"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              O KHON.AI elimina esse perigo. Entrega IA privada, segura e governada, com foco em observabilidade e finOps. Além de oferecer acesso simultâneo aos melhores modelos do mercado.
            </p>
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
            <a
              href="https://portal.khon.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="group px-10 py-5 bg-[#00D9B4] text-black font-bold rounded-full hover:bg-[#00FFC8] transition-all duration-300 flex items-center gap-3 shadow-xl hover:shadow-2xl hover:scale-105 text-lg"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Acessar Plataforma
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="mailto:produtos@overlabs.com?subject=Solicitar Demonstração KHON.AI"
              className="px-10 py-5 border-2 border-[#00D9B4] text-[#00D9B4] font-bold rounded-full hover:bg-[#00D9B4] hover:text-black transition-all duration-300 text-lg"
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
              className="text-5xl font-bold text-white mb-6"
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
                description: "Informações confidenciais sendo enviadas para IAs públicas sem controle"
              },
              {
                icon: <Eye className="w-12 h-12" />,
                title: "Shadow AI",
                description: "Uso não autorizado em toda empresa. Você não sabe quem usa ou o quê compartilha"
              },
              {
                icon: <Lock className="w-12 h-12" />,
                title: "Compliance em risco",
                description: "Impossível auditar decisões. LGPD e regulamentações sendo violadas"
              }
            ].map((item, index) => (
              <div
                key={index}
                className="p-8 bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-2xl hover:border-[#00D9B4] transition-all duration-300"
              >
                <div className="text-[#00D9B4] mb-6">{item.icon}</div>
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

      {/* Comece a Explorar */}
      <section className="py-24 px-6 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2
              className="text-5xl font-bold text-white mb-4"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Comece a Explorar
            </h2>
          </div>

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
              className="text-5xl font-bold text-white mb-6"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Melhores LLMs do mercado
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

      {/* Segurança e Sistema - Camadas */}
      <section className="py-24 px-6 bg-black relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#00D9B4] rounded-full blur-[200px] opacity-10" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            {/* Left - Visual com Imagem de Camadas */}
            <div className="relative flex items-center justify-center">
              <div className="relative w-full max-w-md">
                {/* Camadas empilhadas visualmente */}
                <div className="space-y-3">
                  <div className="w-full h-16 bg-gradient-to-r from-cyan-500 to-cyan-600 rounded-lg flex items-center justify-center shadow-xl">
                    <span className="text-white font-bold text-sm" style={{ fontFamily: "'Outfit', sans-serif" }}>
                      Interface de Chat
                    </span>
                  </div>
                  <div className="w-full h-16 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-lg flex items-center justify-center shadow-xl">
                    <span className="text-white font-bold text-sm" style={{ fontFamily: "'Outfit', sans-serif" }}>
                      Governança & Segurança
                    </span>
                  </div>
                  <div className="w-full h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg flex items-center justify-center shadow-xl">
                    <span className="text-white font-bold text-sm" style={{ fontFamily: "'Outfit', sans-serif" }}>
                      Orquestração Multi-LLM
                    </span>
                  </div>
                  <div className="w-full h-16 bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg flex items-center justify-center shadow-xl">
                    <span className="text-white font-bold text-sm" style={{ fontFamily: "'Outfit', sans-serif" }}>
                      RAG & Conhecimento
                    </span>
                  </div>
                  <div className="w-full h-16 bg-gradient-to-r from-pink-500 to-pink-600 rounded-lg flex items-center justify-center shadow-xl">
                    <span className="text-white font-bold text-sm" style={{ fontFamily: "'Outfit', sans-serif" }}>
                      APIs & Integrações
                    </span>
                  </div>
                </div>

                {/* Linhas conectoras */}
                <div className="absolute -right-8 top-1/2 -translate-y-1/2 flex flex-col gap-8">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-8 h-0.5 bg-gradient-to-r from-[#00D9B4] to-transparent" />
                  ))}
                </div>
              </div>
            </div>

            {/* Right - Content */}
            <div>
              <h2
                className="text-5xl font-bold text-white mb-6"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                Segurança e Sistema
                <br />
                <span className="text-[#00D9B4]">De camadas e resultados</span>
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
                ].map((item, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 text-gray-300"
                    style={{ fontFamily: "'DM Sans', sans-serif" }}
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#00D9B4] flex-shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Como o KHON.AI funciona */}
      <section className="py-24 px-6 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2
              className="text-5xl font-bold text-white mb-6"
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
                description: "Colaboradores acessam uma única plataforma para todas necessidades de IA",
                icon: <Globe className="w-10 h-10" />
              },
              {
                step: "02",
                title: "Governança",
                description: "Camada de segurança valida, filtra e protege cada interação automaticamente",
                icon: <Shield className="w-10 h-10" />
              },
              {
                step: "03",
                title: "Observabilidade",
                description: "Analytics completo, auditoria e controle de custos em tempo real",
                icon: <BarChart3 className="w-10 h-10" />
              }
            ].map((step, index) => (
              <div
                key={index}
                className="relative p-8 bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-2xl hover:border-[#00D9B4] transition-all duration-300"
              >
                <div
                  className="text-6xl font-bold text-[#00D9B4] opacity-20 absolute top-4 right-4"
                  style={{ fontFamily: "'Outfit', sans-serif" }}
                >
                  {step.step}
                </div>
                <div className="text-[#00D9B4] mb-6">{step.icon}</div>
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
              className="text-5xl font-bold text-white mb-6"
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

      {/* Comparison Tables */}
      <section className="py-24 px-6 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2
              className="text-5xl font-bold text-white mb-6"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              O futuro do uso negócios começa hoje
            </h2>
          </div>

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
      <section className="py-32 px-6 bg-gradient-to-br from-[#00D9B4] via-[#0A1628] to-black relative overflow-hidden">
        {/* Radial glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-[#00D9B4] rounded-full blur-[150px] opacity-20" />

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <h2
            className="text-6xl font-bold text-white mb-8"
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            Pronto para transformar
            <br />
            <span className="text-[#00D9B4]">o uso de IA na sua empresa?</span>
          </h2>

          <p
            className="text-2xl text-gray-300 mb-12 max-w-3xl mx-auto"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Empresas que implementam governança de IA agora terão anos de vantagem competitiva
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://portal.khon.ai"
              target="_blank"
              rel="noopener noreferrer"
              className="group px-10 py-5 bg-white text-black font-bold rounded-full hover:bg-gray-100 transition-all duration-300 flex items-center gap-3 shadow-xl hover:shadow-2xl hover:scale-105 text-lg"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Começar Agora
              <ExternalLink className="w-6 h-6" />
            </a>
            <a
              href="mailto:produtos@overlabs.com?subject=Falar com Especialista - KHON.AI"
              className="px-10 py-5 border-2 border-white text-white font-bold rounded-full hover:bg-white hover:text-black transition-all duration-300 text-lg"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Falar com Especialista
            </a>
          </div>

          <div className="mt-16 flex items-center justify-center gap-2 text-gray-400">
            <Mail className="w-5 h-5" />
            <a
              href="mailto:contato@overlabs.com.br"
              className="text-gray-300 hover:text-white transition-colors"
              style={{ fontFamily: "'DM Sans', sans-serif" }}
            >
              contato@overlabs.com.br
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-6 bg-black border-t border-gray-900">
        <div className="max-w-7xl mx-auto">
          {/* Logo */}
          <div className="flex items-center justify-center mb-8">
            <img
              src="../../imports/khon-logo.png"
              alt="KHON.AI"
              className="h-16 w-auto"
            />
          </div>

          {/* Description */}
          <p
            className="text-center text-gray-500 mb-12 max-w-2xl mx-auto"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            KHON.AI é uma solução desenvolvida pela <span className="text-gray-300 font-semibold">Overlabs</span> para uso corporativo de inteligência artificial com segurança e governança.
          </p>

          {/* Links Grid */}
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div>
              <h4
                className="text-white font-bold mb-4"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                Produto
              </h4>
              <ul className="space-y-2">
                {["Funcionalidades", "Segurança", "Integrações", "Preços"].map((item, index) => (
                  <li key={index}>
                    <a
                      href="#"
                      className="text-gray-500 hover:text-[#00D9B4] transition-colors"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4
                className="text-white font-bold mb-4"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                Recursos
              </h4>
              <ul className="space-y-2">
                {["Documentação", "API", "Blog", "Cases"].map((item, index) => (
                  <li key={index}>
                    <a
                      href="#"
                      className="text-gray-500 hover:text-[#00D9B4] transition-colors"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4
                className="text-white font-bold mb-4"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                Empresa
              </h4>
              <ul className="space-y-2">
                {["Sobre", "Carreira", "Contato", "Parceiros"].map((item, index) => (
                  <li key={index}>
                    <a
                      href="#"
                      className="text-gray-500 hover:text-[#00D9B4] transition-colors"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4
                className="text-white font-bold mb-4"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                Legal
              </h4>
              <ul className="space-y-2">
                {["Termos de Uso", "Privacidade", "Cookies", "LGPD"].map((item, index) => (
                  <li key={index}>
                    <a
                      href="#"
                      className="text-gray-500 hover:text-[#00D9B4] transition-colors"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex items-center justify-center gap-6 mb-8 pb-8 border-b border-gray-900">
            <a href="#" className="text-gray-500 hover:text-[#00D9B4] transition-colors">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
            <a href="#" className="text-gray-500 hover:text-[#00D9B4] transition-colors">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
              </svg>
            </a>
            <a href="#" className="text-gray-500 hover:text-[#00D9B4] transition-colors">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221l-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.446 1.394c-.14.18-.357.295-.6.295-.002 0-.003 0-.005 0l.213-3.054 5.56-5.022c.24-.213-.054-.334-.373-.121L7.773 13.98l-2.96-.924c-.64-.203-.658-.64.135-.954l11.566-4.458c.538-.196 1.006.128.832.953z"/>
              </svg>
            </a>
          </div>

          {/* Copyright */}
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
          background: #00D9B4;
          border-radius: 5px;
        }

        ::-webkit-scrollbar-thumb:hover {
          background: #00FFC8;
        }
      `}</style>
    </div>
  );
}
