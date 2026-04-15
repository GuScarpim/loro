import { MessageSquare, Globe, Image as ImageIcon, Lightbulb, FileText, Code, Calculator } from "lucide-react";
import { PageLayout } from "../components/khon/PageLayout";
import { MainPromptInput, QuickAction } from "../components/khon/MainPromptInput";
import { SuggestionCard, SuggestionGrid } from "../components/khon/SuggestionCard";
import logoImage from "figma:asset/7fac59c13def6cb1d5350201074aa98ce44fdb7e.png";

export function HomePage() {
  return (
    <PageLayout centered maxWidth="full">
      <div className="flex flex-col items-center justify-center space-y-8 py-12">
        {/* Logo & Model Name */}
        <div className="flex flex-col items-center space-y-4">
          <div className="flex items-center gap-2">
            <span className="text-xl font-semibold text-gray-900">KHON</span>
            <span className="text-xl font-semibold text-teal-500">.AI</span>
            <span className="px-2 py-0.5 bg-teal-500 text-white text-xs font-medium rounded">PRO</span>
          </div>
          <div className="flex items-center gap-2 text-gray-700">
            <div className="w-1 h-1 bg-blue-500 rounded-full animate-pulse"></div>
            <span className="text-sm">Gemini Lite 2.5</span>
          </div>
        </div>

        {/* Main Prompt Input */}
        <MainPromptInput
          placeholder="Como posso ajudar você hoje?"
          onSubmit={(value) => console.log("Submitted:", value)}
          actions={
            <>
              <QuickAction icon={<Globe className="w-4 h-4" />} label="Pesquisa na Web" />
              <QuickAction icon={<ImageIcon className="w-4 h-4" />} label="Imagem" />
            </>
          }
        />

        {/* Suggestions Section */}
        <div className="w-full max-w-4xl space-y-4">
          <div className="flex items-center justify-center gap-2 text-xs text-gray-500 uppercase tracking-wide">
            <Lightbulb className="w-4 h-4" />
            <span>Sugerido</span>
          </div>

          <SuggestionGrid>
            <SuggestionCard
              icon={<FileText className="w-5 h-5" />}
              title="Ajuda para elaborar AI..."
              description="Melhorias sobre responsividade..."
            />
            <SuggestionCard
              icon={<Code className="w-5 h-5" />}
              title="Auxílio para criação d..."
              description="Função, chamadas externas..."
            />
            <SuggestionCard
              icon={<FileText className="w-5 h-5" />}
              title="Elaboração de Status..."
              description="Inovações, processos pessoa..."
            />
            <SuggestionCard
              icon={<Calculator className="w-5 h-5" />}
              title="Ajudar a escrever um ..."
              description="Interações com telas, elem..."
            />
          </SuggestionGrid>
        </div>
      </div>
    </PageLayout>
  );
}
