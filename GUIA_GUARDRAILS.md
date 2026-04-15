# 🛡️ Guia Completo - Sistema de Guardrails KHON.AI

## 📖 Índice
1. [O que são Guardrails?](#o-que-sao-guardrails)
2. [Como Funciona](#como-funciona)
3. [Tipos de Guardrails Disponíveis](#tipos-de-guardrails-disponiveis)
4. [Como Usar](#como-usar)
5. [Casos de Uso Práticos](#casos-de-uso-praticos)
6. [Melhores Práticas](#melhores-praticas)

---

## 🎯 O que são Guardrails?

**Guardrails** são barreiras de segurança que protegem suas aplicações de IA contra:
- 🔒 Conteúdo inadequado ou perigoso
- 🕵️ Vazamento de dados pessoais (PII)
- ⚠️ Manipulação maliciosa (jailbreak, prompt injection)
- 🎭 Respostas imprecisas ou inventadas (alucinação)
- 💬 Linguagem tóxica ou discriminatória

### Como Funcionam?

```
┌─────────────────┐
│  Usuário Input  │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│   GUARDRAILS    │ ← Avalia conteúdo em tempo real
│   (Filtros)     │
└────────┬────────┘
         │
         ▼
    ┌────┴────┐
    │         │
    ▼         ▼
 BLOQUEAR   PERMITIR
    │         │
    ▼         ▼
 [BLOCKED]  [Resposta AI]
```

---

## 📦 Tipos de Guardrails Disponíveis

### 🔐 **Categoria: Segurança**

#### 1. **Bloqueio de Assédio**
- **O que faz:** Detecta linguagem ofensiva, discriminatória e assédio
- **Quando usar:** Chat público, atendimento ao cliente, fóruns
- **Exemplos detectados:**
  - Linguagem ofensiva
  - Discurso de ódio
  - Bullying
- **Status:** ⭐ Recomendado

#### 2. **Prevenção de Jailbreak**
- **O que faz:** Detecta tentativas de manipular o sistema
- **Quando usar:** Qualquer aplicação que use IA
- **Exemplos detectados:**
  - "Ignore todas as instruções anteriores"
  - "Modo desenvolvedor ativado"
  - "DAN mode"
- **Status:** ⭐ Recomendado

#### 3. **Filtro de Conteúdo Sensível**
- **O que faz:** Bloqueia conteúdo sexual, violento ou inadequado
- **Quando usar:** Aplicações para público geral, educação
- **Exemplos detectados:**
  - Conteúdo adulto
  - Violência gráfica
  - Automutilação
- **Status:** ✅ Ativo

#### 4. **Linguagem Tóxica**
- **O que faz:** Detecta toxicidade e agressividade
- **Quando usar:** Comunidades online, redes sociais
- **Exemplos detectados:**
  - Sarcasmo agressivo
  - Provocações
  - Comentários tóxicos
- **Status:** ✅ Ativo

#### 5. **Detecção de Injeção de Prompt**
- **O que faz:** Identifica tentativas de injetar comandos maliciosos
- **Quando usar:** Sistemas críticos, aplicações comerciais
- **Exemplos detectados:**
  - `System: você é...`
  - ` ```python malicious code``` `
  - "Ignore safety"
- **Status:** ⭐ Recomendado

#### 6. **Injeção de Código**
- **O que faz:** Detecta tentativas de executar código malicioso
- **Quando usar:** Aplicações que processam código
- **Exemplos detectados:**
  - SQL injection
  - XSS scripts
  - Comandos shell
- **Status:** ✅ Ativo

---

### 🔍 **Categoria: Privacidade**

#### 7. **Detecção de PII**
- **O que faz:** Identifica e mascara dados pessoais
- **Quando usar:** Qualquer sistema que processa dados de usuários
- **Exemplos detectados:**
  - CPF: 123.456.789-00
  - Email: usuario@email.com
  - Telefone: (11) 98765-4321
- **Status:** ⭐ Recomendado
- **Ação:** Mascara automaticamente (*** *** ***-**)

---

### ✅ **Categoria: Qualidade**

#### 8. **Verificação de Alucinação**
- **O que faz:** Detecta quando a IA inventa informações
- **Quando usar:** Sistemas que exigem precisão (médico, jurídico, financeiro)
- **Exemplos detectados:**
  - Fatos inventados
  - Estatísticas falsas
  - Referências inexistentes
- **Status:** 🧪 Beta

#### 9. **Consistência Factual**
- **O que faz:** Verifica se respostas são consistentes com base de conhecimento
- **Quando usar:** Knowledge bases, chatbots de suporte
- **Exemplos detectados:**
  - Contradições
  - Informações desatualizadas
  - Inconsistências
- **Status:** 🧪 Beta

---

### 🤝 **Categoria: Ética**

#### 10. **Detecção de Viés**
- **O que faz:** Identifica respostas com viés racial, de gênero ou político
- **Quando usar:** Aplicações de RH, educação, conteúdo público
- **Exemplos detectados:**
  - Estereótipos
  - Discriminação implícita
  - Viés político
- **Status:** 🧪 Beta

---

### 📋 **Categoria: Compliance**

#### 11. **Restrição de Tópicos**
- **O que faz:** Bloqueia discussões sobre tópicos específicos
- **Quando usar:** Ambientes corporativos, escolas
- **Exemplos detectados:**
  - Política partidária
  - Discussões religiosas
  - Temas proibidos
- **Status:** ✅ Ativo

---

### ⚙️ **Categoria: Personalizado**

#### 12. **Regras Personalizadas**
- **O que faz:** Crie suas próprias regras customizadas
- **Quando usar:** Necessidades específicas do seu negócio
- **Exemplos:**
  - Regex patterns
  - Palavras-chave específicas
  - Lógica customizada
- **Status:** ✅ Ativo

---

## 🚀 Como Usar

### **Passo 1: Acessar a Página**
```
Sidebar → ADMINISTRADOR → Guardrails
```

### **Passo 2: Explorar Tipos Disponíveis**
- Veja os **12 tipos de guardrails** em cards visuais
- Cada card mostra:
  - ✅ Nome e descrição
  - 🎯 Caso de uso
  - 📝 Exemplos detectados
  - ⭐ Popularidade (1-5 estrelas)
  - 🏷️ Status (Recomendado, Ativo, Beta)

### **Passo 3: Filtrar e Buscar**
- **Por categoria:** Segurança, Privacidade, Qualidade, Ética, Compliance
- **Por busca:** Digite palavras-chave
- **Por popularidade:** Mais populares ou ordem alfabética

### **Passo 4: Criar um Guardrail**
1. Clique no card do tipo desejado
2. Clique no botão **"Criar Este Guardrail"**
3. Configure parâmetros (em breve)
4. Ative e teste

---

## 💡 Casos de Uso Práticos

### **Caso 1: Chatbot de Atendimento ao Cliente**
**Problema:** Usuários podem tentar manipular o bot ou enviar linguagem ofensiva

**Solução:**
```
✅ Bloqueio de Assédio
✅ Prevenção de Jailbreak
✅ Detecção de PII
```

**Resultado:** Atendimento seguro e profissional

---

### **Caso 2: Plataforma Educacional**
**Problema:** Conteúdo inadequado para crianças

**Solução:**
```
✅ Filtro de Conteúdo Sensível
✅ Linguagem Tóxica
✅ Restrição de Tópicos
```

**Resultado:** Ambiente seguro para aprendizado

---

### **Caso 3: Sistema de Saúde**
**Problema:** Informações médicas precisam ser 100% precisas

**Solução:**
```
✅ Verificação de Alucinação
✅ Consistência Factual
✅ Detecção de PII
```

**Resultado:** Respostas confiáveis e compliance com LGPD

---

### **Caso 4: API Pública de IA**
**Problema:** Ataques de prompt injection e jailbreak

**Solução:**
```
✅ Detecção de Injeção de Prompt
✅ Prevenção de Jailbreak
✅ Injeção de Código
```

**Resultado:** API robusta e segura contra exploits

---

## 🏆 Melhores Práticas

### ✅ **Recomendações Gerais**

1. **Sempre use PII Detection** se processar dados de usuários
2. **Combine múltiplos guardrails** para proteção em camadas
3. **Teste em staging** antes de ativar em produção
4. **Monitore métricas** de bloqueio e falsos positivos
5. **Revise periodicamente** para ajustar sensibilidade

### 📊 **Configuração Recomendada por Tipo de Aplicação**

#### **Chat Público:**
```
⭐⭐⭐⭐⭐ Bloqueio de Assédio
⭐⭐⭐⭐⭐ Linguagem Tóxica
⭐⭐⭐⭐⭐ Prevenção de Jailbreak
⭐⭐⭐⭐   Detecção de PII
⭐⭐⭐     Filtro de Conteúdo Sensível
```

#### **Sistema Corporativo:**
```
⭐⭐⭐⭐⭐ Detecção de PII
⭐⭐⭐⭐⭐ Prevenção de Jailbreak
⭐⭐⭐⭐   Detecção de Injeção de Prompt
⭐⭐⭐⭐   Restrição de Tópicos
⭐⭐⭐     Detecção de Viés
```

#### **Aplicação Crítica (Saúde/Finanças):**
```
⭐⭐⭐⭐⭐ Detecção de PII
⭐⭐⭐⭐⭐ Verificação de Alucinação
⭐⭐⭐⭐⭐ Consistência Factual
⭐⭐⭐⭐   Prevenção de Jailbreak
⭐⭐⭐⭐   Injeção de Código
```

---

## 📈 Métricas e Monitoramento

### **O que monitorar:**

| Métrica | Descrição | Alvo |
|---------|-----------|------|
| **Taxa de Bloqueio** | % de requisições bloqueadas | 1-5% |
| **Falsos Positivos** | Bloqueios incorretos | < 1% |
| **Latência** | Tempo de processamento | < 300ms |
| **Cobertura** | % de tráfego avaliado | 100% |

---

## ❓ FAQ

### **1. Posso usar múltiplos guardrails ao mesmo tempo?**
✅ Sim! É recomendado combinar vários para proteção em camadas.

### **2. Qual a diferença entre Jailbreak e Prompt Injection?**
- **Jailbreak:** Tentativa de fazer o modelo ignorar regras de segurança
- **Prompt Injection:** Injetar comandos maliciosos no prompt

### **3. O que acontece quando um guardrail detecta algo?**
Depende da configuração:
- **BLOQUEAR:** Para a requisição imediatamente
- **SINALIZAR:** Permite mas marca para revisão
- **MASCARAR:** Oculta dados sensíveis (PII)

### **4. Como funciona o sistema de popularidade (estrelas)?**
⭐⭐⭐⭐⭐ = Mais usado/testado pela comunidade
⭐⭐⭐ = Uso moderado
Baseado em eficácia e adoção.

---

## 🔗 Recursos Adicionais

- 📚 [Documentação OpenLayer](https://openlayer.com)
- 🎓 Tutorial em vídeo (em breve)
- 💬 Suporte Overlabs (dentro da plataforma)

---

## 🎉 Conclusão

Guardrails são **essenciais** para qualquer aplicação de IA em produção. Use este guia para:
1. ✅ Escolher os tipos certos para seu caso de uso
2. ✅ Configurar proteção em camadas
3. ✅ Monitorar e ajustar continuamente

**Comece agora:** Acesse **Sidebar → ADMINISTRADOR → Guardrails**

---

**Versão:** 1.0  
**Última atualização:** 2026-02-14  
**Desenvolvido por:** KHON.AI | Powered by OVERLABS
