"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Lock, ArrowLeft, Sparkles, Target, TrendingUp } from "lucide-react";

interface PremiumPreviewProps {
  path: "men" | "care";
  onBack: () => void;
  onRestart: () => void;
}

const premiumPlans = {
  men: {
    title: "EVOLVE Men - Plano Premium",
    color: "from-blue-500 to-cyan-500",
    plans: {
      "30": {
        title: "30 Dias - Fundamentos Visuais",
        objective: "Criar base estética sólida",
        focus: "Ajustes rápidos e acessíveis",
        tasks: [
          "Definir corte de cabelo compatível com formato do rosto",
          "Ajustar barba (ou visual clean) para melhorar percepção do maxilar",
          "Criar rotina simples de skincare (limpeza + hidratação)",
          "Ajustar postura básica (ombros alinhados, pescoço neutro)",
          "Dormir ao menos 7h na maioria dos dias",
          "Usar roupas com melhor caimento (sem trocar guarda-roupa)"
        ]
      },
      "60": {
        title: "60 Dias - Evolução Consistente",
        objective: "Consolidar estilo e presença",
        focus: "Constância e identidade visual",
        tasks: [
          "Padronizar estilo pessoal (cores, cortes, peças-chave)",
          "Manter rotina de autocuidado sem falhas",
          "Incluir atividade física regular (mín. 3x/semana)",
          "Trabalhar linguagem corporal e presença",
          "Ajustar alimentação básica para aparência mais saudável",
          "Eliminar hábitos que impactam negativamente a aparência"
        ]
      },
      "90": {
        title: "90 Dias - Refinamento e Manutenção",
        objective: "Manter e refinar resultados",
        focus: "Estabilidade estética e confiança",
        tasks: [
          "Ajustes finos no estilo pessoal",
          "Manutenção do corte, barba e cuidados",
          "Revisão de hábitos e rotina",
          "Comparação visual antes/depois (sem nota)",
          "Definição de plano de manutenção mensal"
        ]
      }
    }
  },
  care: {
    title: "EVOLVE Care - Plano Premium",
    color: "from-pink-500 to-purple-500",
    plans: {
      "30": {
        title: "30 Dias - Autocuidado Essencial",
        objective: "Criar rotina leve e sustentável",
        focus: "Começar sem sobrecarga",
        tasks: [
          "Estabelecer rotina básica de cuidados com a pele",
          "Organizar produtos e horários de autocuidado",
          "Ajustar postura e consciência corporal",
          "Identificar peças que valorizam o corpo",
          "Melhorar qualidade do sono",
          "Criar um ritual semanal de cuidado pessoal"
        ]
      },
      "60": {
        title: "60 Dias - Harmonia e Consistência",
        objective: "Fortalecer hábitos e estilo",
        focus: "Constância e bem-estar visual",
        tasks: [
          "Consolidar rotina de skincare",
          "Definir estilo pessoal com mais segurança",
          "Ajustar hábitos que impactam aparência (sono, hidratação, estresse)",
          "Praticar autocuidado com regularidade",
          "Trabalhar confiança e presença pessoal"
        ]
      },
      "90": {
        title: "90 Dias - Manutenção e Confiança",
        objective: "Manter resultados com leveza",
        focus: "Autonomia e segurança pessoal",
        tasks: [
          "Manutenção da rotina criada",
          "Ajustes finos de estilo e cuidados",
          "Revisão de hábitos",
          "Comparação visual antes/depois (sem julgamento)",
          "Planejamento de autocuidado contínuo"
        ]
      }
    }
  }
};

export default function PremiumPreview({ path, onBack, onRestart }: PremiumPreviewProps) {
  const data = premiumPlans[path];

  return (
    <div className="min-h-screen flex flex-col items-center p-4 py-12">
      <div className="max-w-5xl w-full space-y-8">
        <Button
          onClick={onBack}
          variant="ghost"
          className="text-purple-200 hover:text-white hover:bg-white/10"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Voltar para análise
        </Button>

        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <div className={`p-4 bg-gradient-to-br ${data.color} rounded-2xl`}>
              <Lock className="w-12 h-12 text-white" />
            </div>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            {data.title}
          </h2>
          <p className="text-xl text-purple-200">
            Planos estruturados de evolução estética
          </p>
        </div>

        {/* Paywall Notice */}
        <Card className="p-6 bg-gradient-to-br from-amber-500/20 to-orange-500/20 backdrop-blur-sm border-amber-400/30">
          <div className="flex items-start gap-4">
            <Lock className="w-6 h-6 text-amber-400 flex-shrink-0 mt-1" />
            <div className="space-y-2">
              <h3 className="text-xl font-bold text-white">Conteúdo Premium</h3>
              <p className="text-amber-100">
                Este conteúdo detalhado está disponível apenas para membros premium. 
                Desbloqueie seu plano completo de evolução estética no EVOLVE.
              </p>
            </div>
          </div>
        </Card>

        <Tabs defaultValue="30" className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-white/10">
            <TabsTrigger value="30">30 Dias</TabsTrigger>
            <TabsTrigger value="60">60 Dias</TabsTrigger>
            <TabsTrigger value="90">90 Dias</TabsTrigger>
          </TabsList>

          {Object.entries(data.plans).map(([days, plan]) => (
            <TabsContent key={days} value={days} className="space-y-6 mt-6">
              <Card className="p-8 bg-white/10 backdrop-blur-sm border-white/20 relative overflow-hidden">
                {/* Blur overlay - INTENSIFICADO */}
                <div className="absolute inset-0 backdrop-blur-[20px] bg-black/70 z-10 flex items-center justify-center">
                  <div className="text-center space-y-4 p-8">
                    <Lock className="w-16 h-16 text-white mx-auto" />
                    <h3 className="text-2xl font-bold text-white">Conteúdo Bloqueado</h3>
                    <p className="text-purple-200 max-w-md">
                      Desbloqueie o plano completo com tarefas detalhadas e orientações práticas
                    </p>
                    <Button
                      size="lg"
                      className={`bg-gradient-to-r ${data.color} hover:opacity-90 text-white`}
                    >
                      Desbloquear Plano Premium
                      <Sparkles className="w-5 h-5 ml-2" />
                    </Button>
                  </div>
                </div>

                {/* Content (blurred) */}
                <div className="space-y-6 select-none pointer-events-none">
                  <div className="space-y-2">
                    <h3 className="text-3xl font-bold text-white">{plan.title}</h3>
                    <div className="flex items-center gap-2 text-purple-200">
                      <Target className="w-5 h-5" />
                      <span>Objetivo: {plan.objective}</span>
                    </div>
                    <div className="flex items-center gap-2 text-purple-200">
                      <TrendingUp className="w-5 h-5" />
                      <span>Foco: {plan.focus}</span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="text-xl font-semibold text-white">Tarefas do Plano</h4>
                    <div className="space-y-3">
                      {plan.tasks.map((task, index) => (
                        <div key={index} className="flex items-start gap-3 p-4 bg-white/5 rounded-lg">
                          <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0 text-white text-sm font-bold">
                            {index + 1}
                          </div>
                          <p className="text-purple-100">{task}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            </TabsContent>
          ))}
        </Tabs>

        {/* CTA Final */}
        <Card className="p-8 bg-gradient-to-br from-purple-600/30 to-pink-600/30 backdrop-blur-sm border-purple-400/50">
          <div className="space-y-6 text-center">
            <h3 className="text-3xl font-bold text-white">
              Tenha clareza sobre o que fazer nos próximos 30, 60 e 90 dias
            </h3>
            <p className="text-xl text-purple-100">
              O EVOLVE não vende beleza. O EVOLVE entrega clareza, direção e evolução consciente.
            </p>
            <Button
              size="lg"
              className={`bg-gradient-to-r ${data.color} hover:opacity-90 text-white text-lg px-8 py-6`}
            >
              Desbloquear Plano Completo
              <Sparkles className="w-6 h-6 ml-2" />
            </Button>
          </div>
        </Card>

        <div className="flex justify-center">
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
