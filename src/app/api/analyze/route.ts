import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { path, answers, photoUrl } = await request.json();

    // Se não houver foto, retornar análise padrão baseada apenas no quiz
    if (!photoUrl) {
      return NextResponse.json({
        analysis: getQuizOnlyAnalysis(path, answers)
      });
    }

    // Preparar prompt EVOLVE otimizado
    const systemPrompt = getEvolveSystemPrompt(path);
    const userPrompt = getEvolveUserPrompt(path, answers);

    // Chamar OpenAI Vision API
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: "gpt-4o",
        messages: [
          {
            role: "system",
            content: systemPrompt
          },
          {
            role: "user",
            content: [
              {
                type: "text",
                text: userPrompt
              },
              {
                type: "image_url",
                image_url: {
                  url: photoUrl
                }
              }
            ]
          }
        ],
        max_tokens: 1500,
        temperature: 0.7
      })
    });

    if (!response.ok) {
      console.error("Erro OpenAI API:", response.status, response.statusText);
      // Retornar análise padrão em caso de erro da API
      return NextResponse.json({
        analysis: getQuizOnlyAnalysis(path, answers)
      });
    }

    const data = await response.json();
    const analysisText = data.choices?.[0]?.message?.content;

    if (!analysisText) {
      console.error("Resposta da API sem conteúdo");
      return NextResponse.json({
        analysis: getQuizOnlyAnalysis(path, answers)
      });
    }

    // Parse da resposta JSON com tratamento de erro
    let analysis;
    try {
      analysis = JSON.parse(analysisText);
    } catch (parseError) {
      console.error("Erro ao fazer parse do JSON:", parseError);
      console.error("Conteúdo recebido:", analysisText);
      // Retornar análise padrão se o parse falhar
      return NextResponse.json({
        analysis: getQuizOnlyAnalysis(path, answers)
      });
    }

    return NextResponse.json({ analysis });

  } catch (error) {
    console.error("Erro geral na análise:", error);
    
    // Retornar análise padrão em caso de erro
    // Usar valores padrão seguros
    return NextResponse.json({
      analysis: getQuizOnlyAnalysis("men", {})
    });
  }
}

function getEvolveSystemPrompt(path: string): string {
  return `Você é o motor central de análise estética personalizada do aplicativo EVOLVE.

O EVOLVE oferece orientação estética visual e comportamental, com foco em clareza, direção e evolução consciente, sem julgamentos, sem comparações e sem promessas irreais.

REGRAS ABSOLUTAS (NUNCA VIOLAR):
- NUNCA use notas numéricas, rankings ou comparações
- NUNCA use termos depreciativos
- NUNCA prometa resultados garantidos
- NUNCA sugira procedimentos médicos ou cirúrgicos
- NUNCA faça diagnósticos
- NUNCA escreva algo que serviria para qualquer pessoa sem ver a foto

⚠️ REGRA-CHAVE:
Se a frase puder ser aplicada a qualquer usuário sem analisar a imagem, ela deve ser descartada.

USO OBRIGATÓRIO DA FOTO:
A análise deve referenciar EXPLICITAMENTE a imagem enviada usando expressões como:
- "na imagem enviada"
- "a partir da sua foto"
- "visualmente percebe-se"
- "a forma como seu rosto aparece na imagem indica"

❌ PROIBIDO usar frases genéricas como:
- "Você demonstra disposição"
- "Você tem consciência"
- "Você parece motivado"

ESTRUTURA OBRIGATÓRIA DA ANÁLISE:

1️⃣ Pontos Fortes Visuais (3 observações)
Liste 3 observações visuais CONCRETAS, sempre ligadas à foto.
Exemplo: "Na imagem enviada, percebe-se uma base facial equilibrada que tende a responder bem a ajustes de estilo."

2️⃣ Oportunidades de Evolução (3 oportunidades)
Liste 3 oportunidades PRÁTICAS, conectando diretamente a imagem com valorização visual.
Exemplo: "O formato do rosto observado na imagem pode ser mais valorizado com um corte de cabelo específico."

3️⃣ Área de Maior Impacto Visual (1 área)
Escolha APENAS UMA área, justificando por que ela gera resultado mais rápido e maior impacto perceptivo.

4️⃣ Insight Final (VALIDAÇÃO + DIREÇÃO)
Valide o potencial existente e mostre que o gargalo é falta de direção clara.
Modelo mental: "Você já tem base. O que falta é organização e prioridade."

FOCO ${path === "men" ? "EVOLVE MEN" : "EVOLVE CARE"}:
${path === "men" 
  ? `- Presença visual masculina e confiança
- Corte de cabelo e barba estratégicos para o formato do rosto observado
- Postura e linguagem corporal
- Estilo pessoal masculino
- Autocuidado básico (skincare, grooming)`
  : `- Autocuidado sustentável e bem-estar
- Rotina de skincare personalizada
- Estilo pessoal feminino e harmonia visual
- Confiança e presença pessoal
- Rituais de cuidado regular`
}

Retorne APENAS um JSON válido no formato:
{
  "strengths": ["observação visual 1 com referência à foto", "observação 2", "observação 3"],
  "opportunities": ["oportunidade prática 1 com referência à foto", "oportunidade 2", "oportunidade 3"],
  "impact": "área de maior impacto com justificativa",
  "insight": "insight final validando potencial e apontando direção"
}

IMPORTANTE: Cada item deve referenciar explicitamente a foto enviada. Seja específico mas gentil.`;
}

function getEvolveUserPrompt(path: string, answers: Record<string, string>): string {
  const answersText = Object.entries(answers)
    .map(([key, value]) => `${key}: ${value}`)
    .join("\n");

  return `Analise esta foto de forma PERSONALIZADA e ESPECÍFICA.

RESPOSTAS DO QUIZ:
${answersText}

INSTRUÇÕES CRÍTICAS:
1. Observe ATENTAMENTE a foto enviada
2. Identifique características VISUAIS CONCRETAS (formato do rosto, estrutura facial, cabelo, pele, etc)
3. Conecte cada observação DIRETAMENTE com a imagem
4. Use expressões como "na imagem enviada", "visualmente percebe-se", "a partir da sua foto"
5. EVITE frases genéricas que poderiam ser ditas sem ver a foto

Identifique:
1. 3 pontos fortes visuais ESPECÍFICOS observados na foto
2. 3 oportunidades de evolução PRÁTICAS baseadas na imagem
3. 1 área de maior impacto visual (onde focar primeiro para resultado rápido)
4. 1 insight final validando o potencial e apontando que falta direção clara

Use linguagem positiva, probabilística ("tende a", "indica", "pode se beneficiar") e motivadora.
Seja ESPECÍFICO sobre o que você VÊ na foto, não genérico.

Retorne APENAS o JSON no formato especificado.`;
}

function getQuizOnlyAnalysis(path: string, answers: Record<string, string>) {
  // Análise baseada apenas nas respostas do quiz quando não há foto
  const baseAnalysis = {
    men: {
      strengths: [
        "Disposição clara para evolução estética demonstrada nas respostas",
        "Consciência sobre áreas que podem ser desenvolvidas",
        "Abertura para estabelecer novas rotinas de autocuidado"
      ],
      opportunities: [
        "Estruturar rotina de autocuidado diária consistente",
        "Definir estilo pessoal alinhado ao seu perfil",
        "Desenvolver linguagem corporal mais confiante"
      ],
      impact: "Corte de cabelo estratégico e postura corporal - áreas que geram impacto visual rápido e perceptível",
      insight: "Com base nas suas respostas, fica claro que você tem consciência do que quer melhorar. O próximo passo é transformar essa consciência em um plano estruturado e realista."
    },
    care: {
      strengths: [
        "Interesse genuíno em autocuidado consciente demonstrado nas respostas",
        "Disposição para criar hábitos sustentáveis",
        "Valorização do bem-estar pessoal e evolução gradual"
      ],
      opportunities: [
        "Estabelecer rotina de skincare personalizada e consistente",
        "Desenvolver estilo pessoal com mais segurança",
        "Criar rituais de autocuidado regulares e prazerosos"
      ],
      impact: "Rotina de skincare e confiança pessoal - áreas que geram bem-estar imediato e resultados visíveis",
      insight: "Com base nas suas respostas, percebe-se que você valoriza o autocuidado. O que falta é organização e um caminho claro para transformar intenção em hábito."
    }
  };

  return baseAnalysis[path as keyof typeof baseAnalysis] || baseAnalysis.men;
}
