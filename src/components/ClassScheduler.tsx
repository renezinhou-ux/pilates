import React, { useState } from "react";
import { CLASS_SESSIONS, STUDIO_INFO } from "../data";
import { Calendar, User, Clock, CheckCircle2, AlertCircle, Phone } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { ClassSession } from "../types";

export default function ClassScheduler() {
  const [selectedSession, setSelectedSession] = useState<ClassSession | null>(null);
  const [formData, setFormData] = useState({ name: "", phone: "", notes: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [filterModality, setFilterModality] = useState<string>("all");

  const modalitiesList = [
    { value: "all", label: "Todas as Modalidades" },
    { value: "aparelhos", label: "Pilates com Aparelhos" },
    { value: "solo", label: "Pilates Solo" },
    { value: "gestantes", label: "Pilates para Gestantes" },
    { value: "terapeutico", label: "Pilates Terapêutico" }
  ];

  // Map filters to session string patterns
  const filteredSessions = CLASS_SESSIONS.filter((session) => {
    if (filterModality === "all") return true;
    if (filterModality === "aparelhos") return session.modality.includes("Aparelhos");
    if (filterModality === "solo") return session.modality.includes("Solo");
    if (filterModality === "gestantes") return session.modality.includes("Gestantes");
    if (filterModality === "terapeutico") return session.modality.includes("Terapêutico");
    return true;
  });

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) return;

    setIsSubmitting(true);
    // Simulate API registration lag
    setTimeout(() => {
      setIsSubmitting(false);
      setBookingSuccess(true);
    }, 800);
  };

  const handleCloseSuccess = () => {
    setBookingSuccess(false);
    setSelectedSession(null);
    setFormData({ name: "", phone: "", notes: "" });
  };

  return (
    <section
      id="agenda"
      className="py-20 sm:py-28 bg-[#f5f9f8] border-y border-brand-green-light relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#2C3E3B] bg-brand-green-medium/20 py-1.5 px-4 rounded-full inline-block">
            Grade de Horários
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-green-dark">
            Agende sua Avaliação no melhor horário
          </h2>
          <p className="text-gray-500 font-light text-base sm:text-lg">
            Veja as vagas livres desta semana, selecione uma turma e solicite sua aula experimental gratuita agora mesmo.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {modalitiesList.map((mod) => (
            <button
              key={mod.value}
              onClick={() => setFilterModality(mod.value)}
              className={`px-4 py-2 rounded-full text-xs font-medium border transition-all ${
                filterModality === mod.value
                  ? "bg-brand-green border-brand-green text-white shadow-xs"
                  : "bg-white border-gray-200 text-gray-600 hover:border-brand-green-medium hover:text-brand-green-dark"
              }`}
            >
              {mod.label}
            </button>
          ))}
        </div>

        {/* Grid of Available Slots */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredSessions.map((session) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                key={session.id}
                className="bg-white rounded-2xl border border-brand-green-light p-6 shadow-xs flex flex-col justify-between hover:shadow-md transition-all group"
              >
                <div className="space-y-4">
                  {/* Day and Time Header */}
                  <div className="flex justify-between items-center pb-3 border-b border-brand-green-light/40">
                    <span className="bg-brand-green-light text-brand-green-dark text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {session.day}-Feira
                    </span>
                    <span className="text-gray-600 font-semibold text-sm flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#80CBC4]" />
                      {session.time}
                    </span>
                  </div>

                  {/* Modality & Instructor */}
                  <div>
                    <h3 className="font-serif text-lg font-bold text-brand-green-dark group-hover:text-brand-green transition-colors">
                      {session.modality}
                    </h3>
                    <p className="text-xs text-gray-505 flex items-center gap-1.5 mt-1">
                      <User className="w-3.5 h-3.5 text-brand-green" />
                      <span>{session.instructor}</span>
                    </p>
                  </div>

                  {/* Available Slots Indicator */}
                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-gray-100 h-2 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          session.availableSlots === 1 ? "bg-amber-400" : "bg-brand-green"
                        }`}
                        style={{ width: `${(session.availableSlots / 3) * 100}%` }}
                      />
                    </div>
                    <span className="text-[11px] font-semibold text-gray-500 whitespace-nowrap">
                      {session.availableSlots} {session.availableSlots === 1 ? "vaga restante" : "vagas livres"}
                    </span>
                  </div>
                </div>

                {/* booking request button */}
                <button
                  onClick={() => {
                    setSelectedSession(session);
                    setBookingSuccess(false);
                  }}
                  className="mt-6 w-full py-2.5 px-4 rounded-xl text-xs font-medium border border-brand-green/30 text-brand-green bg-brand-green-light/50 hover:bg-brand-green hover:text-white transition-all cursor-pointer text-center"
                >
                  Agendar Aula de Teste
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Modal Booking Form Sheet */}
        <AnimatePresence>
          {selectedSession && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4"
            >
              <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl relative overflow-hidden text-left"
              >
                {/* Visual flower detail */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-green-light rounded-full translate-x-12 -translate-y-12 -z-10" />

                {!bookingSuccess ? (
                  <div className="space-y-6">
                    <div>
                      <h3 className="font-serif text-xl sm:text-2xl font-bold text-brand-green-dark">
                        Solicitar Vaga Gratuita
                      </h3>
                      <p className="text-gray-500 text-xs font-light mt-1">
                        Preencha seus dados de contato. Responderemos em minutos confirmando sua matrícula.
                      </p>
                    </div>

                    {/* Class details badge */}
                    <div className="bg-brand-green-light/60 p-4 rounded-2xl border border-brand-green-light flex items-center justify-between text-xs text-brand-green-dark font-medium">
                      <div className="space-y-1">
                        <p className="font-bold text-sm block leading-tight">{selectedSession.modality}</p>
                        <p className="text-gray-505 block">{selectedSession.day}-feira às {selectedSession.time}</p>
                      </div>
                      <span className="bg-brand-green text-white px-2 py-1 rounded-sm text-[10px] tracking-wide font-bold">
                        GRÁTIS
                      </span>
                    </div>

                    {/* Main Form */}
                    <form onSubmit={handleBookingSubmit} className="space-y-4">
                      <div className="space-y-1">
                        <label htmlFor="student-name" className="text-xs font-semibold text-gray-700 block">
                          Seu Nome Completo *
                        </label>
                        <input
                          type="text"
                          id="student-name"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="Ex: Luísa Vasconcelos"
                          className="w-full bg-gray-50 border border-gray-200 focus:border-brand-green text-sm px-4 py-3 rounded-xl focus:outline-none transition-colors"
                        />
                      </div>

                      <div className="space-y-1">
                        <label htmlFor="student-phone" className="text-xs font-semibold text-gray-700 block">
                          Seu WhatsApp *
                        </label>
                        <input
                          type="tel"
                          id="student-phone"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="Ex: (11) 99999-9999"
                          className="w-full bg-gray-50 border border-gray-200 focus:border-brand-green text-sm px-4 py-3 rounded-xl focus:outline-none transition-colors"
                        />
                      </div>

                      <div className="space-y-1">
                        <label htmlFor="student-notes" className="text-xs font-semibold text-gray-700 block">
                          Observações Físicas ou Dores (Opcional)
                        </label>
                        <textarea
                          id="student-notes"
                          rows={2}
                          value={formData.notes}
                          onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                          placeholder="Ex: Hérnia de disco, gestante 4º mês..."
                          className="w-full bg-gray-50 border border-gray-200 focus:border-brand-green text-sm px-4 py-3 rounded-xl focus:outline-none transition-colors"
                        />
                      </div>

                      {/* Action buttons */}
                      <div className="flex gap-3 pt-2">
                        <button
                          type="button"
                          onClick={() => setSelectedSession(null)}
                          className="flex-1 bg-gray-100 hover:bg-gray-150 text-gray-700 py-3 rounded-xl text-xs font-semibold transition"
                        >
                          Cancelar
                        </button>
                        <button
                          type="submit"
                          disabled={isSubmitting}
                          className="flex-1 bg-brand-green hover:bg-brand-green-dark disabled:opacity-50 text-white py-3 rounded-xl text-xs font-semibold transition flex items-center justify-center gap-1"
                        >
                          {isSubmitting ? (
                            <span>Alocando vaga...</span>
                          ) : (
                            <span>Confirmar Vaga</span>
                          )}
                        </button>
                      </div>
                    </form>
                  </div>
                ) : (
                  /* Success Screen State */
                  <div className="space-y-6 text-center py-4">
                    <div className="w-16 h-16 rounded-full bg-brand-green/15 text-brand-green flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-10 h-10" />
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-serif text-2xl font-bold text-gray-800">
                        Vaga Reservada!
                      </h3>
                      <p className="text-sm text-gray-500 max-w-xs mx-auto">
                        Mapeamos seu agendamento, <strong>{formData.name}</strong>. Nossa equipe entrará em contato via WhatsApp para confirmar seu acesso.
                      </p>
                    </div>

                    {/* Class Details summary card */}
                    <div className="bg-brand-green-light p-4 rounded-2xl border border-brand-green-light/60 space-y-1 text-xs text-brand-green-dark font-medium max-w-xs mx-auto">
                      <p className="font-bold text-sm block">{selectedSession.modality}</p>
                      <p className="text-gray-500 block">{selectedSession.day}-feira às {selectedSession.time}</p>
                      <p className="text-[10px] text-brand-green font-bold inline-block bg-white px-2 py-0.5 rounded-full mt-1">
                        Prof: {selectedSession.instructor}
                      </p>
                    </div>

                    {/* CTA to start WhatsApp dialog directly */}
                    <div className="pt-2">
                      <a
                        href={`https://wa.me/${STUDIO_INFO.whatsappNumber}?text=Olá! Acabei de me matricular na aula experimental de ${selectedSession.modality} na ${selectedSession.day}-feira às ${selectedSession.time}. Meu nome é ${formData.name}.`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-[#25d366] hover:bg-[#20ba5a] text-white py-3 px-6 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 mx-auto cursor-pointer"
                      >
                        <Phone className="w-4 h-4" />
                        <span>Acelerar pelo WhatsApp</span>
                      </a>
                    </div>

                    <button
                      onClick={handleCloseSuccess}
                      className="text-xs text-gray-400 hover:text-gray-600 block mx-auto underline"
                    >
                      Voltar à agenda
                    </button>
                  </div>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
