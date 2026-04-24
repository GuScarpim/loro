# Plano de mudanças - Landing Page Khon.ai

Fonte do QA: `alteracao/260423_LP_Khon_QA.docx`  
URL revisada no QA: `https://khon.ai/`  
Arquivos principais:

- `index.html`
- `src/app/pages/LandingPage.tsx`
- `src/assets/`

Legenda:

- `[x]` já está feito no código atual.
- `[ ]` ainda precisa ser feito.
- Itens parciais ficam desmarcados e trazem a observação `Status: parcial`.

## Status das correções do QA

### 1. HTML title

- [x] Ajustar o `<title>` do HTML para exatamente `Khon.ai | Overlabs`.

Status validado:

- `index.html` está com o title exato: `Khon.ai | Overlabs`.

Critério de aceite:

- O title final deve ser exatamente:

```html
Khon.ai | Overlabs
```

### 2. CTAs e links de contato

- [x] Remover o botão `Acessar Plataforma` da hero/início.
- [x] Manter apenas um CTA na hero, centralizado.
- [x] Trocar os emails `contato@overlabs.com.br` por `contato@overlabs.com`.
- [x] Remover links para `portal.khon.ai`; não há ocorrência atual no código.
- [x] Remover botões/links de `Preços` ou equivalentes sem destino real.
- [x] Garantir que todos os botões/CTAs apontem para `mailto:contato@overlabs.com`.

Status validado:

- Hero, CTA final, CTA central e link de email visível usam `mailto:contato@overlabs.com`.
- O footer não possui links de `Preços` nem links com `href="#"`.

Critério de aceite:

```text
mailto:contato@overlabs.com
```

### 3. Logo principal

- [x] Aumentar o logo do Khon.ai no início da página.

Status validado:

- O logo da hero usa `src/assets/logo_branco.png` com tamanho responsivo `h-24 md:h-28`.
- Validado por screenshot desktop e mobile.

### 4. Texto da hero

- [x] Substituir o texto da hero pelo texto aprovado no QA.

Texto atual aprovado:

```text
O Khon.ai elimina esse perigo. Entrega IA privada, segura e com governança, com foco em observabilidade e FinOps. Além de oferecer acesso simultâneo aos melhores modelos de IA do mercado.
```

### 5. Título da seção de cards iniciais

- [x] Trocar `Comece a Explorar` por `Conheça o Khon.ai`.

### 6. Título da seção de LLMs

- [x] Trocar o título para exatamente:

```text
O Khon.ai já vem com as melhores LLMs do mercado
```

Status validado.

- O título está com `as melhores LLMs`.

### 7. Ordem das seções da pirâmide e cards

- [x] Reordenar as seções para que a pirâmide/camadas venha antes dos cards explicativos.
- [x] Depois da pirâmide, exibir os cards explicativos.

Status validado:

- A ordem atual é:

1. Seção visual da pirâmide/camadas.
2. Cards explicativos:
   - `GOVERNANÇA & AUDITORIA`
   - `SEGURANÇA & PROTEÇÃO DE DADOS`
   - `PRODUTIVIDADE & FERRAMENTAS`
   - `EFICIÊNCIA & AUTOMAÇÃO`
3. Seção de LLMs.

### 8. Substituir visual de camadas pela pirâmide

- [x] Substituir o visual atual de barras empilhadas pela pirâmide de camadas do QA.

Status validado:

- O visual de barras empilhadas foi removido.
- A seção agora usa uma pirâmide responsiva com as quatro camadas e labels laterais do QA.

Conteúdo conceitual da pirâmide:

- Base: `Governança` / `Auditoria`
- Segunda camada: `Segurança` / `Proteção de dados`
- Terceira camada: `Produtividade` / `Ferramentas`
- Topo: `Eficiência` / `Automação`

Labels laterais:

- `Observabilidade / Métricas / Tokens`
- `Guardrails / Integrações externas`
- `Multi LLM / Tools / Busca híbrida`
- `Interface / Agentes eficientes (Head Count)`

### 9. CTA "O futuro do seu negócio começa hoje"

- [x] Trocar a seção atual de comparativo por um bloco CTA centralizado.
- [x] O título `O futuro do seu negócio começa hoje` já existe.
- [x] Incluir subtítulo aprovado.
- [x] Incluir botão `Tenho interesse`.
- [x] Apontar o botão para `mailto:contato@overlabs.com`.
- [x] Remover a tabela/comparativo `KHON.AI` vs `IA Pública` se ela conflitar com o layout do QA.

Status validado:

- A seção agora é um CTA centralizado.
- O subtítulo aprovado foi incluído:

```text
Potencialize sua produtividade explorando o melhor de cada LLM com segurança absoluta. Garanta o controle total com auditoria por usuário, dados em rede privada e bloqueios personalizados, tudo isso reduzindo custos ao centralizar múltiplos modelos em uma única plataforma.
```

- O botão foi incluído:

```text
Tenho interesse
```

### 10. Cor principal

- [x] Trocar a cor principal de `#00D9B4` para `#00BFB3`.

Status validado.

- A busca de resíduos não encontrou `#00D9B4`, `rgba(0, 217, 180, ...)` nem `#00FFC8` em `index.html` e `src/app/pages/LandingPage.tsx`.

De:

```text
RGB 0, 217, 180
#00D9B4
rgba(0, 217, 180, ...)
```

Para:

```text
RGB 0, 191, 179
#00BFB3
rgba(0, 191, 179, ...)
```

### 11. Footer

- [x] Corrigir a imagem quebrada do footer.
- [x] Usar import de asset para o logo do Khon.ai no footer, em vez de string relativa.
- [x] Remover footer antigo com colunas e links sem destino real.
- [x] Remover ícones sociais com `href="#"`.
- [x] A frase institucional já existe.
- [x] Inserir logo da Overlabs centralizado entre a frase institucional e o copyright.
- [x] Linkar o logo da Overlabs para `https://www.overlabs.com`.
- [x] O copyright já existe.

Status validado:

- O footer usa `logoKhon` importado via asset.
- As colunas `Produto`, `Recursos`, `Empresa`, `Legal` foram removidas.
- Não há links com `href="#"`.

Footer final esperado:

1. Logo do Khon.ai.
2. Frase:

```text
KHON.AI é uma solução desenvolvida pela Overlabs para uso corporativo de inteligência artificial com segurança e governança.
```

3. Logo da Overlabs centralizado.
4. Link do logo da Overlabs:

```text
https://www.overlabs.com
```

5. Copyright:

```text
© 2026 Overlabs. Todos os direitos reservados.
```

### 12. Checklist final de QA

- [x] Nenhum link aponta para `portal.khon.ai`.
- [x] Nenhum CTA aponta para `contato@overlabs.com.br`.
- [x] Todos os CTAs apontam para `mailto:contato@overlabs.com`.
- [x] A landing usa `#00BFB3` como cor principal no lugar de `#00D9B4`.
- [x] A ordem visual segue: pirâmide antes dos cards explicativos.
- [x] O footer não possui links sem destino real.
- [x] O title do HTML está exatamente `Khon.ai | Overlabs`.

## Plano de execução recomendado

### Fase 1 - Constantes e assets

- [x] Criar constantes no topo de `src/app/pages/LandingPage.tsx`:
  - `CONTACT_MAILTO = "mailto:contato@overlabs.com"`
  - `PRIMARY_COLOR = "#00BFB3"` se a implementação optar por centralizar estilos inline.
- [x] Importar o logo da Overlabs com `new URL(...)`, igual aos demais assets.
- [x] Trocar o footer para usar `logoKhon` importado, não caminho relativo em string.

### Fase 2 - Correções rápidas de conteúdo

- [x] Corrigir o `<title>` em `index.html`.
- [x] Trocar todos os CTAs para `mailto:contato@overlabs.com`.
- [x] Trocar o email visível de `contato@overlabs.com.br` para `contato@overlabs.com`, se esse bloco continuar na página.
- [x] Corrigir `os melhores LLMs` para `as melhores LLMs`.

### Fase 3 - Cor principal

- [x] Substituir todas as ocorrências de `#00D9B4` por `#00BFB3`, exceto onde houver decisão visual explícita diferente.
- [x] Substituir `rgba(0, 217, 180, ...)` por `rgba(0, 191, 179, ...)`.
- [x] Revisar hovers e scrollbar para evitar sobras de `#00D9B4` ou `#00FFC8`.

### Fase 4 - Reordenação e pirâmide

- [x] Mover a seção de camadas para antes dos cards `Conheça o Khon.ai`.
- [x] Substituir as barras empilhadas por um componente visual de pirâmide responsivo.
- [x] Manter os cards explicativos logo após a pirâmide.
- [x] Depois dos cards, manter a seção de LLMs.

### Fase 5 - CTA central

- [x] Substituir o comparativo `KHON.AI` vs `IA Pública` pelo CTA centralizado do QA.
- [x] Adicionar subtítulo aprovado.
- [x] Adicionar botão `Tenho interesse`.
- [x] Linkar botão para `mailto:contato@overlabs.com`.

### Fase 6 - Footer com logos novas

- [x] Remover colunas e links não funcionais.
- [x] Remover ícones sociais sem destino real.
- [x] Usar logo Khon.ai com asset importado.
- [x] Inserir logo Overlabs centralizado e clicável.
- [x] Garantir espaçamento vertical: Khon.ai, frase institucional, Overlabs, copyright.

### Fase 7 - Validação

- [x] Rodar busca por resíduos:

```bash
rg -n "00D9B4|0, 217, 180|00FFC8|contato@overlabs.com.br|portal\\.khon|href=\"#\"|Acessar Plataforma|Preços" index.html src/app/pages/LandingPage.tsx
```

- [x] Rodar build/lint disponível no projeto.
- [x] Validar visualmente desktop e mobile.

## Plano com base nas logos novas adicionadas

Logos novas detectadas em `src/assets/`:

- `Overlabs_O-01.png` - símbolo `O` teal, transparente, adequado para fundo escuro.
- `Overlabs_O-02.png` - símbolo `O` escuro, transparente, adequado para fundo claro.
- `Overlabs_logo V2-01.png` - wordmark Overlabs teal, transparente.
- `Overlabs_logo V2-02.png` - variação escura/semitransparente; usar apenas se houver fundo claro compatível.
- `Overlabs_logo V2-03.png` - wordmark preto, transparente; adequado para fundo claro.
- `Overlabs_logo V2-04.png` - wordmark branco, transparente; adequado para fundo escuro.
- `Overlabs_logo V2-05.png` - wordmark teal, transparente; adequado para fundo escuro e alinhado à nova cor principal.
- `Overlabs_logo V2 (4)-06.png`, `Overlabs_logo V2 (4)-07.png`, `Overlabs_logo V2 (4)-08.png` - variações compactas/menores; usar apenas se o layout precisar de versão reduzida.

Decisão recomendada para a landing:

- [x] Usar `src/assets/Overlabs_logo V2-05.png` no footer, porque combina com a cor principal `#00BFB3` e funciona bem sobre fundo preto.
- [x] Validar contraste do logo teal no QA visual; não foi necessário trocar para `src/assets/Overlabs_logo V2-04.png`.
- [x] Não usar os arquivos com nome contendo `(4)` no footer principal, a menos que o wordmark horizontal fique grande demais no mobile.
- [x] Manter `Overlabs_O-01.png` reservado para favicon, selo pequeno ou marca auxiliar; não substituir o wordmark do footer por ele.

Implementação recomendada:

```tsx
const logoKhon = new URL("../../assets/logo_branco.png", import.meta.url).href;
const logoOverlabs = new URL("../../assets/Overlabs_logo V2-05.png", import.meta.url).href;
```

Uso esperado no footer:

```tsx
<img src={logoKhon} alt="KHON.AI" className="h-16 w-auto" />

<a href="https://www.overlabs.com" target="_blank" rel="noreferrer">
  <img src={logoOverlabs} alt="Overlabs" className="h-8 md:h-10 w-auto" />
</a>
```

Critérios para as logos:

- [x] Nenhum `<img>` deve apontar para caminho relativo como `../../imports/...` dentro do JSX.
- [x] Todas as logos devem ter `alt` claro.
- [x] Logo da Overlabs deve estar centralizada entre a frase institucional e o copyright.
- [x] Logo da Overlabs deve ser clicável e abrir `https://www.overlabs.com`.
- [x] O tamanho da logo no mobile não pode estourar a largura do footer.
