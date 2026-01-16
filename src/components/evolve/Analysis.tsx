"use client";

import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Sparkles, TrendingUp, Target, Zap, AlertTriangle, ArrowRight, Loader2 } from "lucide-react";

interface AnalysisProps {
  path: "men" | "care";
  answers: Record<string, string>;
  photoUrl: string | null;
  onViewPremium: () => void;
  onRestart: () => void;
}

interface AnalysisResult {
  strengths: string[];
  opportunities: string[];
  impact: string;
  insight: string;
}

export default function Analysis({ path, answers, photoUrl, onViewPremium, onRestart }: AnalysisProps) {
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    generateAnalysis();
  }, [photoUrl, path]);

  const generateAnalysis = async () => {
    setIsLoading(true);
    
    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          path,
          answers,
          photoUrl
        })
      });

      if (response.ok) {
        const data = await response.json();
        setAnalysisResult(data.analysis);
      } else {
        throw new Error("Erro na análise");
      }
    } catch (error) {
      console.error("Erro ao gerar análise:", error);
      // Fallback para análise padrão
      setAnalysisResult(getFallbackAnalysis(path));
    } finally {
      setIsLoading(false);
    }
  };

  const getFallbackAnalysis = (path: string): AnalysisResult => {
    const fallback = {
      men: {
        strengths: [
          "Disposição clara para evolução estética",
          "Consciência sobre áreas de desenvolvimento",
          "Abertura para novas rotinas"
        ],
        opportunities: [
          "Estruturar rotina de autocuidado diária",
          "Definir estilo pessoal estratégico",
          "Desenvolver presença visual mais confiante"
        ],
        impact: "Corte de cabelo estratégico e postura - geram impacto visual rápido e perceptível",
        insight: "Você tem base para evoluir. O que falta é um plano claro e organizado."
      },
      care: {
        strengths: [
          "Interesse genuíno em autocuidado consciente",
          "Disposição para criar hábitos sustentáveis",
          "Valorização do bem-estar pessoal"
        ],
        opportunities: [
          "Estabelecer rotina de skincare personalizada",
          "Desenvolver estilo pessoal com segurança",
          "Criar rituais de autocuidado regulares"
        ],
        impact: "Rotina de skincare e confiança - geram bem-estar imediato e resultados visíveis",
        insight: "Você valoriza o autocuidado. O que falta é organização e um caminho claro."
      }
    };
    return fallback[path as keyof typeof fallback];
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-4">
        <div className="text-center space-y-6">
          <Loader2 className="w-16 h-16 text-purple-400 animate-spin mx-auto" />
          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-white">
              {photoUrl ? "Analisando sua foto..." : "Gerando sua análise..."}
            </h3>
            <p className="text-purple-200">
              {photoUrl 
                ? "Estamos personalizando sua análise estética com base na imagem enviada"
                : "Estamos criando sua análise personalizada"
              }
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (!analysisResult) {
    return null;
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 py-12">
      <div className="max-w-4xl w-full space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <div className="p-4 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl">
              <Sparkles className="w-12 h-12 text-white" />
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Sua Análise Estética
          </h2>
          <p className="text-xl text-purple-200">
            {photoUrl 
              ? "Resultado personalizado com base na sua foto e respostas"
              : "Resultado baseado nas suas respostas"
            }
          </p>
        </div>

        {/* 1️⃣ Pontos Fortes Visuais */}
        <Card className="p-8 bg-gradient-to-br from-green-500/20 to-emerald-500/20 backdrop-blur-sm border-green-400/30">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <TrendingUp className="w-8 h-8 text-green-400" />
              <h3 className="text-2xl font-bold text-white">Pontos Fortes Visuais</h3>
            </div>
            <div className="space-y-4">
              {analysisResult.strengths.map((strength, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-green-400 rounded-full mt-2 flex-shrink-0" />
                  <p className="text-green-50 text-lg">{strength}</p>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* 2️⃣ Oportunidades de Evolução */}
        <Card className="p-8 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 backdrop-blur-sm border-blue-400/30">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <Target className="w-8 h-8 text-blue-400" />
              <h3 className="text-2xl font-bold text-white">Oportunidades de Evolução</h3>
            </div>
            <div className="space-y-4">
              {analysisResult.opportunities.map((opportunity, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 flex-shrink-0" />
                  <p className="text-blue-50 text-lg">{opportunity}</p>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* 3️⃣ Área de Maior Impacto Visual */}
        <Card className="p-8 bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-sm border-purple-400/30">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Zap className="w-8 h-8 text-purple-400" />
              <h3 className="text-2xl font-bold text-white">Área de Maior Impacto Visual</h3>
            </div>
            <p className="text-xl text-purple-50 leading-relaxed">
              {analysisResult.impact}
            </p>
          </div>
        </Card>

        {/* 4️⃣ Insight Final */}
        <Card className="p-8 bg-gradient-to-br from-amber-500/20 to-orange-500/20 backdrop-blur-sm border-amber-400/30">
          <div className="space-y-4 text-center">
            <h3 className="text-2xl font-bold text-white">💡 Insight Final</h3>
            <p className="text-lg text-amber-50 leading-relaxed">
              {analysisResult.insight}
            </p>
          </div>
        </Card>

        {/* TRANSIÇÃO EMOCIONAL (ANTI-PROCRASTINAÇÃO) */}
        <Card className="p-8 bg-gradient-to-br from-red-500/20 to-orange-500/20 backdrop-blur-sm border-red-400/30">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <AlertTriangle className="w-8 h-8 text-red-400" />
              <h3 className="text-2xl font-bold text-white">⚠️ Antes de seguir</h3>
            </div>
            <p className="text-lg text-red-50 leading-relaxed">
              {photoUrl 
                ? "Com base na sua foto, fica claro que não falta potencial. O risco real é continuar sem direção clara, testando ajustes aleatórios e demorando mais para ver resultado."
                : "Com base nas suas respostas, fica claro que você tem consciência do que quer melhorar. O risco real é continuar sem direção clara, testando ajustes aleatórios e demorando mais para ver resultado."
              }
            </p>
            <p className="text-xl text-white font-semibold text-center pt-2">
              O EVOLVE existe para encurtar esse caminho.
            </p>
          </div>
        </Card>

        {/* PLANO PREMIUM (APRESENTAÇÃO) */}
        <Card className="p-8 bg-gradient-to-br from-purple-600/30 to-pink-600/30 backdrop-blur-sm border-purple-400/50">
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-white text-center">
              Plano Estruturado de Evolução
            </h3>
            <p className="text-purple-100 text-lg leading-relaxed">
              Existe um plano estruturado que transforma sua análise em um caminho claro, 
              dividido em etapas simples e realistas:
            </p>
            <div className="space-y-3 text-purple-50">
              <div className="flex items-start gap-3">
                <div className="text-2xl">✓</div>
                <div>
                  <p className="font-semibold text-lg">30 dias</p>
                  <p className="text-purple-200">Ajustes que geram impacto rápido</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="text-2xl">✓</div>
                <div>
                  <p className="font-semibold text-lg">60 dias</p>
                  <p className="text-purple-200">Consolidação de hábitos e identidade visual</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="text-2xl">✓</div>
                <div>
                  <p className="font-semibold text-lg">90 dias</p>
                  <p className="text-purple-200">Refinamento, manutenção e consistência</p>
                </div>
              </div>
            </div>
            <div className="text-center space-y-2 pt-4">
              <p className="text-white font-semibold">Sem improviso.</p>
              <p className="text-white font-semibold">Sem exageros.</p>
              <p className="text-white font-semibold">Sem promessas irreais.</p>
            </div>
            
            {/* CTA PRINCIPAL */}
            <Button
              onClick={onViewPremium}
              size="lg"
              className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white text-lg py-6"
            >
              Quero clareza total para evoluir agora
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </Card>

        {/* AVISO FINAL AUTOMÁTICO */}
        <Card className="p-6 bg-slate-800/50 backdrop-blur-sm border-slate-600/30">
          <p className="text-sm text-slate-300 text-center leading-relaxed">
            A análise visual apresentada é orientativa, baseada em padrões gerais de percepção estética, 
            com finalidade educativa. Resultados variam conforme hábitos e consistência.
          </p>
        </Card>

        {/* Botão Fazer Nova Análise */}
        <div className="flex justify-center pt-4">
          <Button
            onClick={onRestart}
            variant="ghost"
            className="text-purple-200 hover:text-white hover:bg-white/10"
          >
            Fazer nova análise
          </Button>
        </div>
      </div>
    </div>
  );
}
