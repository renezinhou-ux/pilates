import { TESTIMONIALS } from "../data";
import { Quote, Star } from "lucide-react";
import { motion } from "motion/react";

export default function Testimonials() {
  return (
    <section
      id="depoimentos"
      className="py-20 sm:py-28 bg-white relative overflow-hidden"
    >
      {/* Soft circular pastel overlays */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-brand-green-light rounded-full blur-3xl pointer-events-none -translate-x-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-green-light rounded-full blur-3xl pointer-events-none translate-x-1/3" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#2C3E3B] bg-brand-green-medium/20 py-1.5 px-4 rounded-full inline-block">
            Histórias Reais
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-green-dark">
            O que dizem os nossos alunos
          </h2>
          <p className="text-gray-500 font-light text-base sm:text-lg">
            Quem vivencia o método atesta a melhora na qualidade de vida, no sono e nas dores. Conheça as experiências de quem escolheu investir em si mesmo.
          </p>
        </div>

        {/* Review Cards Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((test, index) => (
            <div
              key={test.id}
              className="bg-brand-green-light/20 rounded-3xl p-8 border border-brand-green-light/50 shadow-xs flex flex-col justify-between hover:shadow-md transition-all duration-300 relative group"
            >
              {/* Soft Quote Icon */}
              <div className="absolute top-6 right-6 text-brand-green/10 group-hover:text-brand-green/20 transition-colors">
                <Quote className="w-12 h-12 rotate-180" />
              </div>

              {/* Text content */}
              <div className="space-y-4 relative">
                {/* Score */}
                <div className="flex text-amber-400 gap-0.5">
                  {[...Array(test.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                <p className="text-gray-650 font-light text-sm leading-relaxed italic">
                  "{test.text}"
                </p>
              </div>

              {/* Author Footer */}
              <div className="pt-6 mt-6 border-t border-brand-green-light/50 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-green/10 text-brand-green font-serif font-bold text-sm flex items-center justify-center">
                  {test.name.charAt(0)}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-brand-green-dark leading-normal">
                    {test.name}
                  </h4>
                  <p className="text-[10px] text-gray-500 font-light mt-0.5">
                    {test.role}
                  </p>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Google / Social review badge */}
        <div className="mt-16 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-gray-50 hover:bg-gray-100 border border-gray-150 py-3.5 px-6 rounded-2xl transition">
            <div className="flex items-center gap-2">
              <span className="font-bold text-gray-800 text-sm">Excelente</span>
              <div className="flex text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
            </div>
            <span className="hidden sm:inline text-gray-300">|</span>
            <p className="text-xs text-gray-500 font-medium">
              Avaliação média de <strong>4.9 de 5 estrelas</strong> baseado em 86 opiniões no Google.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
