import { PLANS, STUDIO_INFO } from "../data";
import { Check, ShieldCheck, HeartPulse } from "lucide-react";
import { motion } from "motion/react";

export default function Plans() {
  return (
    <section
      id="planos"
      className="py-20 sm:py-28 bg-[#fdfdfd] relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-semibold uppercase tracking-widest text-brand-green bg-brand-green-light py-1 px-3.5 rouned-full inline-block rounded-full">
            Nossos Valores
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-green-dark">
            Investimento na sua qualidade de vida
          </h2>
          <p className="text-gray-500 font-light text-base sm:text-lg">
            Planos sem pegadinhas ou taxas extras de matrícula. Escolha o formato de frequência que melhor atenda seu calendário e suas metas de bem-estar.
          </p>
        </div>

        {/* Pricing Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 items-stretch">
          {PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`rounded-3xl border p-6 flex flex-col justify-between transition-all duration-300 relative ${
                plan.isHighlighted
                  ? "bg-white border-2 border-brand-green shadow-xl lg:scale-105 z-10"
                  : "bg-white/60 border-gray-100 hover:border-brand-green-medium/40 hover:bg-white hover:shadow-md"
              }`}
            >
              {/* Highlight badge for the recommended plan */}
              {plan.isHighlighted && (
                <span className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 bg-brand-green text-white text-[10px] uppercase tracking-widest font-bold py-1.5 px-3.5 rounded-full shadow-md whitespace-nowrap">
                  Mais Recomendado
                </span>
              )}

              {/* Card content top */}
              <div className="space-y-5">
                <div>
                  <h3 className="font-serif text-xl font-bold text-brand-green-dark leading-snug">
                    {plan.name}
                  </h3>
                  <p className="text-xs text-gray-500 mt-1 min-h-[32px] font-light">
                    {plan.description}
                  </p>
                </div>

                {/* Price Display */}
                <div className="py-2 border-y border-brand-green-light/60 flex items-baseline gap-1">
                  <span className="font-serif text-3xl sm:text-4xl font-bold text-brand-green-dark">
                    {plan.price}
                  </span>
                  <span className="text-xs text-gray-500">
                    {plan.period}
                  </span>
                </div>

                {/* Features List */}
                <ul className="space-y-2.5">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-gray-600">
                      <div className="w-4 h-4 rounded-full bg-brand-green/10 text-brand-green flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3" />
                      </div>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <div className="pt-6 mt-6 border-t border-brand-green-light/40">
                <a
                  href={`https://wa.me/${STUDIO_INFO.whatsappNumber}?text=Olá,%20gostaria%20de%20saber%20mais%20e%20me%20inscrever%20no%20${plan.name}.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full py-3 px-4 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all text-center cursor-pointer ${
                    plan.isHighlighted
                      ? "bg-brand-green hover:bg-brand-green-dark text-white shadow-md shadow-brand-green/20"
                      : "bg-[#E0F2F1] hover:bg-brand-green-medium/45 text-brand-green-dark"
                  }`}
                >
                  <span>
                    {plan.price === "Grátis" ? "Agendar Grátis" : "Quero Adquirir"}
                  </span>
                </a>
              </div>

            </div>
          ))}
        </div>

        {/* Security & Guarantee Trust Card */}
        <div className="mt-12 p-6 rounded-2xl bg-brand-green-light border border-brand-green-medium/30 flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
          <div className="w-12 h-12 rounded-full bg-brand-green-medium/20 text-brand-green-dark flex items-center justify-center shrink-0">
            <ShieldCheck className="w-6 h-6 text-brand-green-medium" />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-brand-green-dark">
              Garantia de Adaptação Saudável
            </h4>
            <p className="text-xs text-gray-500 font-light mt-0.5">
              Não se adaptou ao horário ou deseja alterar a modalidade no meio do mês? Facilitamos modificações imediatas sem burocracias de contrato. Sua saúde mental é nossa maior prioridade.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
