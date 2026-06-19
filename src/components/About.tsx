import { INSTRUCTOR } from "../data";
import { Award, GraduationCap, CheckCircle2 } from "lucide-react";
import { motion } from "motion/react";

export default function About() {
  return (
    <section
      id="sobre"
      className="py-20 sm:py-28 bg-white relative overflow-hidden"
    >
      {/* Decorative floral/organic vector backgrounds */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-brand-green-light rounded-full -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-brand-green-light rounded-full translate-y-1/3 -translate-x-1/4 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Image with Experience Badge */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative max-w-sm sm:max-w-md lg:max-w-none w-full aspect-square">
              {/* Overlapping backgrounds */}
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-green-medium/20 to-brand-green-light rounded-2xl -rotate-3 transform scale-102" />
              <div className="absolute inset-0 bg-brand-green-light rounded-2xl rotate-3 transform scale-102" />
              
              {/* Real Instructor Photo */}
              <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-xl border-4 border-white">
                <img
                  src={INSTRUCTOR.avatar}
                  alt={INSTRUCTOR.name}
                  className="w-full h-full object-cover select-none"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Floating years of experience counter badge */}
              <div className="absolute -bottom-6 -right-4 sm:-right-6 bg-brand-green-dark text-white p-5 rounded-2xl shadow-xl border border-brand-green-light flex flex-col items-center justify-center text-center">
                <span className="font-serif text-3xl sm:text-4xl font-bold leading-tight">
                  +{INSTRUCTOR.experienceYears}
                </span>
                <span className="text-[10px] uppercase tracking-wider font-semibold opacity-90 block mt-0.5">
                  Anos de Amor<br />ao Pilates
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Bio details */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#80CBC4] block">
                Nossa Missão & Liderança
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brand-green-dark">
                Quem conduz o seu equilíbrio?
              </h2>
            </div>

            <div className="space-y-4 text-gray-600 leading-relaxed font-light text-base">
              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-brand-green-dark italic">
                {INSTRUCTOR.name}
              </h3>
              <p className="border-l-2 border-[#80CBC4] pl-4 italic text-sm text-gray-500">
                {INSTRUCTOR.role}
              </p>
              <p>
                {INSTRUCTOR.bio}
              </p>
            </div>

            {/* Specialties & Certifications Tabs Grid */}
            <div className="grid sm:grid-cols-2 gap-6 pt-4 border-t border-brand-green-light">
              
              {/* Specialties column */}
              <div className="space-y-3">
                <h4 className="flex items-center gap-2 text-sm font-semibold text-brand-green-dark uppercase tracking-wide">
                  <Award className="w-5 h-5 text-brand-green" />
                  <span>Áreas de Foco</span>
                </h4>
                <ul className="space-y-2">
                  {INSTRUCTOR.specialties.map((spec, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                      <CheckCircle2 className="w-4 h-4 text-brand-green shrink-0 mt-0.5" />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Formação column */}
              <div className="space-y-3">
                <h4 className="flex items-center gap-2 text-sm font-semibold text-brand-green-dark uppercase tracking-wide">
                  <GraduationCap className="w-5 h-5 text-brand-green" />
                  <span>Formação e Títulos</span>
                </h4>
                <ul className="space-y-2">
                  {INSTRUCTOR.certificates.map((cert, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                      <CheckCircle2 className="w-4 h-4 text-brand-green shrink-0 mt-0.5" />
                      <span>{cert}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
