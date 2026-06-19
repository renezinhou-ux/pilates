import { useState } from "react";
import { MODALITIES, DETAIL_PATH } from "../data";
import { Compass, Settings, Heart, Shield, Check, Info, ArrowLeftRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const iconMap: Record<string, any> = {
  Compass: Compass,
  Settings: Settings,
  Heart: Heart,
  Shield: Shield,
};

export default function Modalities() {
  const [activeTab, setActiveTab] = useState<string>("solo");

  const activeModality = MODALITIES.find((m) => m.id === activeTab) || MODALITIES[0];
  const ActiveIcon = iconMap[activeModality.iconName] || Compass;

  return (
    <section
      id="modalidades"
      className="py-20 sm:py-28 bg-[#fbfdfd] border-y border-brand-green-light relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#2C3E3B] bg-brand-green-medium/20 py-1.5 px-4 rounded-full inline-block">
            Nossos Serviços
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-green-dark">
            Modalidades sob medida para seu ritmo
          </h2>
          <p className="text-gray-500 font-light text-base sm:text-lg">
            No Studio Equilíbrio, adaptamos a prática ao seu corpo. Selecione as modalidades abaixo para ver qual se encaixa perfeitamente nas suas necessidades.
          </p>
        </div>

        {/* Desktop View: Interactive Split Screen Component */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-8 items-stretch pt-2">
          
          {/* Left Column: Tab Menu Buttons */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {MODALITIES.map((mod) => {
              const Icon = iconMap[mod.iconName] || Compass;
              const isActive = activeTab === mod.id;
              
              return (
                <button
                  key={mod.id}
                  onClick={() => setActiveTab(mod.id)}
                  className={`w-full text-left p-6 rounded-2xl border transition-all duration-300 flex items-center gap-5 relative overflow-hidden ${
                    isActive
                      ? "bg-white border-brand-green shadow-md translate-x-2"
                      : "bg-white/50 border-gray-100 hover:border-brand-green-medium/40 hover:bg-white"
                  }`}
                >
                  {/* Color bar indicator */}
                  {isActive && (
                    <div className="absolute top-0 bottom-0 left-0 w-1.5 bg-brand-green" />
                  )}
                  
                  {/* Icon */}
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-all ${
                      isActive
                        ? "bg-brand-green text-white"
                        : "bg-brand-green-light text-brand-green"
                    }`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  
                  <div>
                    <h3 className="font-serif text-lg font-bold text-brand-green-dark leading-tight">
                      {mod.title}
                    </h3>
                    <p className="text-gray-500 text-xs font-light mt-1 line-clamp-1">
                      {mod.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Dynamic Detail Panel with Photos */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-brand-green-light p-8 shadow-sm flex flex-col justify-between relative overflow-hidden min-h-[500px]">
            {/* Soft decorative badge */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-[#fdfaf5] rounded-full translate-x-12 -translate-y-12 pointer-events-none" />

            {/* Switch animation container */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="space-y-6 relative"
              >
                {/* Header inside Panel */}
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-brand-green/10 flex items-center justify-center text-brand-green shrink-0">
                    <ActiveIcon className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="font-serif text-2xl sm:text-3xl font-bold text-brand-green-dark">
                      {activeModality.title}
                    </h3>
                    <div className="inline-flex items-center gap-1.5 mt-1.5 text-xs text-brand-green font-semibold uppercase tracking-wider">
                      <Info className="w-3.5 h-3.5" />
                      <span>Sessões individualizadas de alta qualidade</span>
                    </div>
                  </div>
                </div>

                <p className="text-gray-650 font-light leading-relaxed text-base">
                  {activeModality.description}
                </p>

                {/* Benefits List */}
                <div className="space-y-3">
                  <h4 className="text-sm uppercase tracking-wider font-semibold text-brand-green-dark">
                    Principais Benefícios:
                  </h4>
                  <div className="grid sm:grid-cols-2 gap-3.5">
                    {activeModality.benefits.map((benefit, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-3 p-3 rounded-xl bg-brand-green-light/40 border border-brand-green-light"
                      >
                        <div className="w-5 h-5 rounded-full bg-brand-green text-white flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3.5 h-3.5" />
                        </div>
                        <span className="text-sm font-medium text-gray-700 leading-tight">
                          {benefit}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Quick CTA inside active block */}
            <div className="pt-8 border-t border-brand-green-light mt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <img
                  src={DETAIL_PATH}
                  alt="Aparelhos especiais de Pilates Studio Equilíbrio"
                  className="w-12 h-12 rounded-lg object-cover"
                  referrerPolicy="no-referrer"
                />
                <span className="text-xs text-gray-500 font-light max-w-[200px]">
                  Venha vivenciar essa modalidade na prática!
                </span>
              </div>
              <a
                href="#agenda"
                className="bg-[#80CBC4] hover:bg-[#66b1a8] text-[#2C3E3B] font-bold px-6 py-3 rounded-full text-xs uppercase tracking-wider transition-colors cursor-pointer"
              >
                Experimentar {activeModality.title.split(' ')[0]} grátis
              </a>
            </div>

          </div>

        </div>

        {/* Mobile View: Cards Carousel/Stacked Layout */}
        <div className="lg:hidden space-y-6">
          {MODALITIES.map((mod) => {
            const Icon = iconMap[mod.iconName] || Compass;
            
            return (
              <div
                key={mod.id}
                className="bg-white rounded-2xl border border-brand-green-light p-6 shadow-xs space-y-4"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[var(--color-brand-green-light)] text-brand-green flex items-center justify-center shrink-0">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-bold text-brand-green-dark">
                      {mod.title}
                    </h3>
                  </div>
                </div>

                <p className="text-gray-600 text-sm font-light leading-relaxed">
                  {mod.description}
                </p>

                {/* Benefits */}
                <div className="pt-2 space-y-2">
                  <span className="text-xs font-semibold uppercase text-brand-green-dark block">
                    Benefícios em destaque:
                  </span>
                  <div className="space-y-1.5">
                    {mod.benefits.slice(0, 3).map((benefit, index) => (
                      <div key={index} className="flex items-start gap-2 text-xs text-gray-600">
                        <Check className="w-4 h-4 text-brand-green shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
