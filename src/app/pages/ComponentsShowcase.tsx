import { FileText, Plus, Globe, Image as ImageIcon, Settings } from "lucide-react";
import { PageLayout, PageHeader, Card } from "../components/khon/PageLayout";
import { PrimaryButton } from "../components/khon/PrimaryButton";
import { SuggestionCard, SuggestionGrid } from "../components/khon/SuggestionCard";
import { MainPromptInput, QuickAction } from "../components/khon/MainPromptInput";
import { SidebarItem, SidebarSearch } from "../components/khon/Sidebar";

export function ComponentsShowcase() {
  return (
    <PageLayout maxWidth="xl">
      <PageHeader
        title="Showcase de Componentes"
        subtitle="Todos os componentes do KHON.AI Design System"
      />

      <div className="space-y-8">
        {/* Buttons Section */}
        <section>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Botões</h3>
          <Card>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-500 mb-2">Primary Button - Tamanhos</p>
                <div className="flex items-center gap-3">
                  <PrimaryButton size="sm">Pequeno</PrimaryButton>
                  <PrimaryButton size="md">Médio</PrimaryButton>
                  <PrimaryButton size="lg">Grande</PrimaryButton>
                </div>
              </div>

              <div>
                <p className="text-sm text-gray-500 mb-2">Primary Button - Com ícone</p>
                <div className="flex items-center gap-3">
                  <PrimaryButton icon={<Plus className="w-4 h-4" />} size="md">
                    Novo Item
                  </PrimaryButton>
                  <PrimaryButton icon={<Settings className="w-4 h-4" />} size="md">
                    Configurar
                  </PrimaryButton>
                </div>
              </div>

              <div>
                <p className="text-sm text-gray-500 mb-2">Primary Button - Full Width</p>
                <PrimaryButton icon={<Plus className="w-4 h-4" />} fullWidth>
                  Botão Largo
                </PrimaryButton>
              </div>

              <div>
                <p className="text-sm text-gray-500 mb-2">Quick Actions</p>
                <div className="flex items-center gap-2">
                  <QuickAction icon={<Globe className="w-4 h-4" />} label="Pesquisa na Web" />
                  <QuickAction icon={<ImageIcon className="w-4 h-4" />} label="Imagem" />
                  <QuickAction label="Sem ícone" />
                </div>
              </div>
            </div>
          </Card>
        </section>

        {/* Cards Section */}
        <section>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Cards</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card padding="none">
              <div className="p-6">
                <h4 className="font-medium text-gray-900 mb-2">Card sem padding</h4>
                <p className="text-sm text-gray-600">
                  Use padding="none" e adicione padding manualmente
                </p>
              </div>
            </Card>

            <Card padding="sm">
              <h4 className="font-medium text-gray-900 mb-2">Card padding SM (16px)</h4>
              <p className="text-sm text-gray-600">Padding pequeno</p>
            </Card>

            <Card padding="md">
              <h4 className="font-medium text-gray-900 mb-2">Card padding MD (24px)</h4>
              <p className="text-sm text-gray-600">Padding médio (padrão)</p>
            </Card>

            <Card padding="lg">
              <h4 className="font-medium text-gray-900 mb-2">Card padding LG (32px)</h4>
              <p className="text-sm text-gray-600">Padding grande</p>
            </Card>

            <Card padding="md" hover>
              <h4 className="font-medium text-gray-900 mb-2">Card com Hover</h4>
              <p className="text-sm text-gray-600">Passe o mouse para ver o efeito</p>
            </Card>
          </div>
        </section>

        {/* Suggestion Cards */}
        <section>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Suggestion Cards</h3>
          <SuggestionGrid>
            <SuggestionCard
              icon={<FileText className="w-5 h-5" />}
              title="Com ícone e descrição"
              description="Descrição curta do card de sugestão"
            />
            <SuggestionCard
              title="Apenas título"
              description="Sem ícone, mas com descrição"
            />
            <SuggestionCard
              icon={<Settings className="w-5 h-5" />}
              title="Com ícone apenas"
            />
            <SuggestionCard
              title="Título simples"
            />
          </SuggestionGrid>
        </section>

        {/* Main Prompt Input */}
        <section>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Main Prompt Input</h3>
          <Card>
            <div className="space-y-6">
              <div>
                <p className="text-sm text-gray-500 mb-3">Input simples</p>
                <MainPromptInput placeholder="Digite sua mensagem..." />
              </div>

              <div>
                <p className="text-sm text-gray-500 mb-3">Input com quick actions</p>
                <MainPromptInput
                  placeholder="Como posso ajudar você hoje?"
                  actions={
                    <>
                      <QuickAction icon={<Globe className="w-4 h-4" />} label="Pesquisa na Web" />
                      <QuickAction icon={<ImageIcon className="w-4 h-4" />} label="Imagem" />
                    </>
                  }
                />
              </div>
            </div>
          </Card>
        </section>

        {/* Sidebar Components */}
        <section>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Componentes da Sidebar</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <h4 className="font-medium text-gray-900 mb-3">Sidebar Search</h4>
              <SidebarSearch placeholder="Pesquisar..." />
            </Card>

            <Card>
              <h4 className="font-medium text-gray-900 mb-3">Sidebar Items</h4>
              <div className="space-y-1">
                <SidebarItem
                  icon={<FileText className="w-4 h-4" />}
                  label="Item Normal"
                />
                <SidebarItem
                  icon={<Settings className="w-4 h-4" />}
                  label="Item Ativo"
                  active
                />
                <SidebarItem label="Sem ícone" />
              </div>
            </Card>
          </div>
        </section>

        {/* Typography */}
        <section>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Tipografia</h3>
          <Card>
            <div className="space-y-4">
              <div>
                <h1>Heading 1 - 24px Semibold</h1>
                <p className="text-sm text-gray-500">Tag: &lt;h1&gt;</p>
              </div>
              <div>
                <h2>Heading 2 - 20px Semibold</h2>
                <p className="text-sm text-gray-500">Tag: &lt;h2&gt;</p>
              </div>
              <div>
                <h3>Heading 3 - 18px Semibold</h3>
                <p className="text-sm text-gray-500">Tag: &lt;h3&gt;</p>
              </div>
              <div>
                <p className="text-base">Body Text - 14px Regular</p>
                <p className="text-sm text-gray-500">Tag: &lt;p&gt; ou text-base</p>
              </div>
              <div>
                <p className="text-sm">Small Text - 12px Regular</p>
                <p className="text-xs text-gray-500">Class: text-sm</p>
              </div>
              <div>
                <p className="text-xs">Tiny Text - 10px Regular</p>
                <p className="text-xs text-gray-500">Class: text-xs</p>
              </div>
            </div>
          </Card>
        </section>

        {/* Colors */}
        <section>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Cores</h3>
          <Card>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-500 mb-2">Primária (Teal)</p>
                <div className="flex items-center gap-2">
                  <div className="w-16 h-16 bg-teal-500 rounded-lg"></div>
                  <div className="w-16 h-16 bg-teal-600 rounded-lg"></div>
                  <div className="w-16 h-16 bg-teal-700 rounded-lg"></div>
                  <div className="flex flex-col justify-center">
                    <p className="text-xs font-medium">teal-500 (default)</p>
                    <p className="text-xs font-medium">teal-600 (hover)</p>
                    <p className="text-xs font-medium">teal-700 (active)</p>
                  </div>
                </div>
              </div>

              <div>
                <p className="text-sm text-gray-500 mb-2">Neutros (Gray)</p>
                <div className="flex items-center gap-2">
                  <div className="w-12 h-12 bg-gray-50 border border-gray-200 rounded-lg"></div>
                  <div className="w-12 h-12 bg-gray-100 rounded-lg"></div>
                  <div className="w-12 h-12 bg-gray-200 rounded-lg"></div>
                  <div className="w-12 h-12 bg-gray-400 rounded-lg"></div>
                  <div className="w-12 h-12 bg-gray-500 rounded-lg"></div>
                  <div className="w-12 h-12 bg-gray-700 rounded-lg"></div>
                  <div className="w-12 h-12 bg-gray-900 rounded-lg"></div>
                </div>
                <p className="text-xs text-gray-500 mt-1">50, 100, 200, 400, 500, 700, 900</p>
              </div>
            </div>
          </Card>
        </section>

        {/* Spacing */}
        <section>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Espaçamento (8pt Grid)</h3>
          <Card>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-2 h-8 bg-teal-500"></div>
                <span className="text-sm">8px (gap-2, p-2)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-8 bg-teal-500"></div>
                <span className="text-sm">16px (gap-4, p-4)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-6 h-8 bg-teal-500"></div>
                <span className="text-sm">24px (gap-6, p-6)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-teal-500"></div>
                <span className="text-sm">32px (gap-8, p-8)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-10 h-8 bg-teal-500"></div>
                <span className="text-sm">40px (gap-10, p-10)</span>
              </div>
            </div>
          </Card>
        </section>

        {/* Border Radius */}
        <section>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Border Radius</h3>
          <Card>
            <div className="flex items-center gap-4">
              <div className="text-center">
                <div className="w-20 h-20 bg-teal-500 rounded-lg mb-2"></div>
                <p className="text-xs">rounded-lg (12px)</p>
              </div>
              <div className="text-center">
                <div className="w-20 h-20 bg-teal-500 rounded-xl mb-2"></div>
                <p className="text-xs">rounded-xl (16px)</p>
              </div>
              <div className="text-center">
                <div className="w-20 h-20 bg-teal-500 rounded-2xl mb-2"></div>
                <p className="text-xs">rounded-2xl (24px)</p>
              </div>
              <div className="text-center">
                <div className="w-20 h-20 bg-teal-500 rounded-full mb-2"></div>
                <p className="text-xs">rounded-full (pill)</p>
              </div>
            </div>
          </Card>
        </section>
      </div>
    </PageLayout>
  );
}
