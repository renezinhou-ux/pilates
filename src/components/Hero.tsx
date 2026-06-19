import { ArrowRight, Star, Heart, Activity } from "lucide-react";
import { HERO_PATH, STUDIO_INFO } from "../data";
import { motion } from "motion/react";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen pt-28 pb-16 flex items-center bg-gradient-to-tr from-brand-green-light via-white to-brand-green-light overflow-hidden"
    >
      {/* Decorative blurry backgrounds */}
      <div className="absolute top-1/4 left-0 w-72 h-72 bg-brand-green-medium/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-brand-green-medium/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative w-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center lg:min-h-[calc(100vh-12rem)]">
          
          {/* Hero text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-7 flex flex-col justify-center space-y-6 text-left"
          >
            {/* Rating / Trust badge */}
            <div className="inline-flex items-center gap-2 bg-white/70 backdrop-blur-xs py-1.5 px-3.5 rounded-full border border-brand-green-medium/25 w-fit shadow-xs">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <span className="text-xs font-semibold text-brand-green-dark">
                Estúdio de Pilates Nº 1 da Região
              </span>
            </div>

            {/* Slogan & Title */}
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-light text-brand-green-dark tracking-tight leading-[1.1] md:leading-[1.05]">
              Mais força,<br />
              mais equilíbrio,<br />
              <span className="text-brand-green-medium font-normal italic">mais você.</span>
            </h1>

            <p className="text-gray-600 text-lg sm:text-xl max-w-xl font-light leading-relaxed">
              Descubra um método integrado de reabilitação, força profunda e flexibilidade. Pratique em um ambiente acolhedor, com acompanhamento de fisioterapeutas dedicados à sua saúde.
            </p>

            {/* Badges / Keypoints */}
            <div className="grid grid-cols-2 gap-4 py-2 text-sm text-brand-green-dark font-medium">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-[#E0F2F1] border border-brand-green-medium flex items-center justify-center text-brand-green-dark">
                  <Heart className="w-4 h-4 fill-current text-brand-green-medium" />
                </div>
                <span className="italic">Fisioterapeutas no local</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-[#E0F2F1] border border-brand-green-medium flex items-center justify-center text-brand-green-dark">
                  <Activity className="w-4 h-4 text-brand-green-medium" />
                </div>
                <span className="italic">Aparelhos modernos</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a
                href="#agenda"
                className="bg-brand-green hover:bg-brand-green-dark text-white text-base font-semibold px-8 py-4 rounded-full flex items-center justify-center gap-2.5 transition-all duration-300 transform hover:scale-[1.02] shadow-lg shadow-brand-green/20"
              >
                <span>Agendar Avaliação Grátis</span>
                <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href="#modalidades"
                className="bg-white/80 hover:bg-white text-gray-700 hover:text-brand-green border border-gray-200 hover:border-brand-green-medium text-base font-semibold px-8 py-4 rounded-full flex items-center justify-center gap-2 transition-all"
              >
                Conhecer Modalidades
              </a>
            </div>
          </motion.div>

          {/* Hero image panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            {/* Elegant organic shape frames */}
            <div className="absolute inset-4 -m-4 border border-brand-green/30 rounded-3xl -rotate-2 transform scale-102 pointer-events-none" />
            <div className="absolute inset-4 -m-4 border border-brand-lilac/20 rounded-3xl rotate-1 transform scale-102 pointer-events-none" />
            
            {/* Real generated image */}
            <div className="relative overflow-hidden rounded-2xl shadow-2xl bg-white aspect-[4/3] lg:aspect-[3/4]">
              <img
                src={HERO_PATH}
                alt="Aula de pilates no Studio Equilíbrio com modernos reformers de madeira"
                className="w-full h-full object-cover select-none"
                referrerPolicy="no-referrer"
              />
              {/* Floating feature label overlay */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md p-4 rounded-xl shadow-lg border border-brand-green-light">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-brand-green/10 flex items-center justify-center text-brand-green font-bold">
                    100%
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-brand-green-dark leading-tight">
                      Acompanhamento Customizado
                    </h4>
                    <p className="text-gray-500 text-xs mt-0.5">
                      No máximo 3 alunos por horário registrado
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
