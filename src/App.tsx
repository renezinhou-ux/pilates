import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Modalities from "./components/Modalities";
import Plans from "./components/Plans";
import ClassScheduler from "./components/ClassScheduler";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";
import { MessageCircle, Check } from "lucide-react";
import { STUDIO_INFO } from "./data";
import { motion } from "motion/react";

export default function App() {
  const whatsappUrl = `https://wa.me/${STUDIO_INFO.whatsappNumber}?text=Olá!%20Visitei%20o%20site%2520e%20gostaria%20de%20agendar%20uma%20avaliação%20gratuita%20no%20Studio%20Equilíbrio%20Pilates.`;

  return (
    <div className="relative antialiased selection:bg-brand-green selection:text-white">
      {/* Floating Sticky Header */}
      <Header />

      {/* Hero Banner Section */}
      <Hero />

      {/* Main Content Layout */}
      <main>
        {/* Value Prop Banner */}
        <section className="bg-brand-green-dark text-[#F7FBF9] py-6 border-y border-brand-green-medium/15">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row items-center justify-around gap-4 text-xs sm:text-sm font-medium tracking-wide">
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-brand-green-medium" />
                <span>Atendimento de Fisioterapeutas Clínicos</span>
              </div>
              <div className="h-4 w-px bg-brand-green-medium/20 hidden md:inline" />
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-brand-green-medium" />
                <span>No máximo 3 Alunos por horário - Atendimento personalizado</span>
              </div>
              <div className="h-4 w-px bg-brand-green-medium/20 hidden md:inline" />
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 text-brand-green-medium" />
                <span>Agendamento e reposições via App exclusivo</span>
              </div>
            </div>
          </div>
        </section>

        {/* Section: About block */}
        <About />

        {/* Section: Modalities interactive panel */}
        <Modalities />

        {/* Section: Plans and Packages grids */}
        <Plans />

        {/* Section: Live Interactive Scheduler and instant appointment booking */}
        <ClassScheduler />

        {/* Section: Real Reviews */}
        <Testimonials />
      </main>

      {/* Interactive Footer & Location Maps */}
      <Footer />

      {/* Floating WhatsApp Action Button */}
      <div className="fixed bottom-6 right-6 z-40">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="relative flex items-center justify-center w-14 h-14 bg-[#25d366] hover:bg-[#1ebd5a] text-white rounded-full transition-all duration-300 shadow-xl hover:shadow-[0_8px_24px_rgba(37,211,102,0.4)] group active:scale-95 cursor-pointer"
          title="Falar direto no WhatsApp - Agendar Avaliação"
        >
          {/* Pulsing ring effect */}
          <span className="absolute inset-0 rounded-full bg-[#25d366]/40 animate-ping opacity-75 pointer-events-none" />
          
          <MessageCircle className="w-7 h-7 fill-white text-white group-hover:rotate-6 transition-transform duration-300" />
          
          {/* Floating tool label, visible on hover */}
          <span className="absolute right-16 bg-white text-gray-800 text-xs font-bold py-2 px-3.5 rounded-xl opacity-0 translate-x-4 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 whitespace-nowrap shadow-md border border-gray-100">
            Fale Conosco
          </span>
        </a>
      </div>
    </div>
  );
}
