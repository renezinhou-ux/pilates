import { STUDIO_INFO } from "../data";
import { Phone, Mail, MapPin, Clock, Instagram, Send, Heart, ArrowUp } from "lucide-react";

export default function Footer() {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      id="contato"
      className="bg-brand-green-dark text-brand-green-light pt-16 pb-8 relative overflow-hidden"
    >
      {/* Wave decorative outline top border */}
      <div className="absolute top-0 inset-x-0 h-1.5 bg-brand-green-medium" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 pb-12 border-b border-brand-green-medium/15">
          
          {/* Column 1: Contact Detail Cards & Socials */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="text-[10px] uppercase tracking-widest text-[#80CBC4] font-bold block mb-1">
                Studio Equilíbrio Pilates
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight">
                Venha nos visitar
              </h3>
              <p className="text-gray-300 text-xs font-light mt-1 max-w-sm">
                Marque uma visita para conhecer de perto nosso acolhedor espaço físico, nossos fisioterapeutas e modernos aparelhos.
              </p>
            </div>

            {/* List */}
            <div className="space-y-4 text-sm font-light">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#80CBC4] shrink-0 mt-0.5" />
                <span className="text-gray-200">{STUDIO_INFO.address}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#80CBC4] shrink-0" />
                <a
                  href={`tel:${STUDIO_INFO.whatsappNumber}`}
                  className="text-gray-200 hover:text-white transition-colors"
                >
                  {STUDIO_INFO.phone}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#80CBC4] shrink-0" />
                <a
                  href={`mailto:${STUDIO_INFO.email}`}
                  className="text-gray-200 hover:text-white transition-colors break-all"
                >
                  {STUDIO_INFO.email}
                </a>
              </div>
            </div>

            {/* Open Hours Table card */}
            <div className="p-4 rounded-2xl bg-black/10 border border-[#3D5451] space-y-2.5">
              <h4 className="flex items-center gap-2 text-xs font-bold text-[#80CBC4] uppercase tracking-wide">
                <Clock className="w-4 h-4" />
                <span>Horários de Funcionamento</span>
              </h4>
              <div className="space-y-1.5 text-xs">
                {STUDIO_INFO.workingHours.map((wh, i) => (
                  <div key={i} className="flex justify-between text-gray-300">
                    <span>{wh.days}:</span>
                    <span className="font-semibold text-white">{wh.hours}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Socials buttons */}
            <div className="flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-black/15 border border-[#3D5451] flex items-center justify-center text-brand-green-medium hover:bg-[#80CBC4] hover:text-brand-green-dark transition-all shadow-xs"
                aria-label="Seguir no Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href={`https://wa.me/${STUDIO_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-black/15 border border-[#3D5451] flex items-center justify-center text-brand-green-medium hover:bg-[#80CBC4] hover:text-brand-green-dark transition-all shadow-xs"
                aria-label="Chamar no WhatsApp"
              >
                <Send className="w-4 h-4" />
              </a>
            </div>

          </div>

          {/* Column 2: Live Responsive IFrame Map */}
          <div className="lg:col-span-7 h-[300px] sm:h-[380px] rounded-3xl overflow-hidden shadow-lg border-2 border-[#3D5451] bg-[#1F2D2B] relative">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.1956553813955!2d-46.6543132!3d-23.5614138!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59c8da0aa315%3A0xad1eec0b57e0e7a2!2sAv.%20Paulista%2C%201000%20-%20Bela%20Vista%2C%20S%C3%A3o%20Paulo%20-%20SP%2C%2001310-100!5e0!3m2!1spt-BR!2sbr!4v1718817325000!5m2!1spt-BR!2sbr"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer"
              title="Localização do Studio Equilíbrio Pilates no Google Maps"
              className="absolute inset-0 w-full h-full grayscale-[15%] contrast-[110%] opacity-90 hover:opacity-100 hover:grayscale-0 transition-all duration-500"
            />
          </div>

        </div>

        {/* Footer Base bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-gray-300 font-light">
          
          {/* Left institutional credits */}
          <div className="flex items-center gap-1.5 text-center md:text-left">
            <span>© {new Date().getFullYear()} Studio Equilíbrio Pilates. Todos os direitos reservados.</span>
            <span className="hidden md:inline">|</span>
            <span className="flex items-center gap-1">
              Desenvolvido com <Heart className="w-3 h-3 text-[#e87171] fill-current" /> para sua saúde.
            </span>
          </div>

          {/* Quick legal links & back to top */}
          <div className="flex items-center gap-6">
            <a href="#sobre" className="hover:text-white transition-colors">Sobre</a>
            <a href="#modalidades" className="hover:text-white transition-colors">Modalidades</a>
            <a href="#planos" className="hover:text-white transition-colors">Planos</a>
            <button
              onClick={handleScrollToTop}
              className="w-8 h-8 rounded-full bg-black/15 border border-[#3D5451] flex items-center justify-center text-brand-green-medium hover:bg-[#80CBC4] hover:text-brand-green-dark transition-all cursor-pointer shadow-xs"
              title="Voltar ao início de tudo"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>
      </div>
    </footer>
  );
}
