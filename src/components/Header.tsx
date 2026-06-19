import { useState, useEffect } from "react";
import { Menu, X, Phone, Heart } from "lucide-react";
import { STUDIO_INFO } from "../data";
import { motion, AnimatePresence } from "motion/react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Início", href: "#" },
    { name: "Sobre Nós", href: "#sobre" },
    { name: "Modalidades", href: "#modalidades" },
    { name: "Planos", href: "#planos" },
    { name: "Depoimentos", href: "#depoimentos" },
    { name: "Grade de Horários", href: "#agenda" },
    { name: "Contato", href: "#contato" }
  ];

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/80 backdrop-blur-md shadow-sm border-b border-brand-green-light py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-full bg-brand-green/10 flex items-center justify-center text-brand-green group-hover:bg-brand-green/20 transition-all duration-300">
              <Heart className="w-5 h-5 fill-current" />
            </div>
            <div>
              <span className="font-serif text-lg sm:text-xl font-bold tracking-tight text-brand-green-dark block leading-none">
                Studio Equilíbrio
              </span>
              <span className="text-[10px] uppercase tracking-widest text-brand-green font-semibold block mt-1">
                Pilates & Bem-Estar
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-sm font-medium text-gray-600 hover:text-brand-green transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-brand-green hover:after:w-full after:transition-all after:duration-300"
              >
                {item.name}
              </a>
            ))}
          </nav>

          {/* Header Action Button */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={`https://wa.me/${STUDIO_INFO.whatsappNumber}?text=Olá! Gostaria de agendar uma consulta experimental no Studio Equilíbrio Pilates.`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-brand-green hover:bg-brand-green-dark text-white px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2 transition-all duration-300 shadow-md shadow-brand-green/10 hover:shadow-lg hover:shadow-brand-green/20"
            >
              <Phone className="w-4 h-4 fill-white" />
              <span>Agende pelo WhatsApp</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              id="mobile-menu-toggle"
              className="p-2 rounded-lg text-gray-600 hover:text-brand-green hover:bg-gray-150 transition-colors"
              aria-label="Abrir menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            id="mobile-drawer"
            className="lg:hidden border-t border-brand-green-light bg-white/95 backdrop-blur-md overflow-hidden"
          >
            <div className="px-4 pt-4 pb-6 space-y-2">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-3 rounded-lg text-base font-medium text-gray-700 hover:text-brand-green hover:bg-brand-green-light transition-all"
                >
                  {item.name}
                </a>
              ))}
              <div className="pt-4 border-t border-brand-green-light">
                <a
                  href={`https://wa.me/${STUDIO_INFO.whatsappNumber}?text=Olá,%20gostaria%20de%20agendar%20uma%20aula%20experimental%20no%20Studio%20Equilíbrio.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-brand-green hover:bg-brand-green-dark text-white py-3 px-4 rounded-xl font-medium flex items-center justify-center gap-2 transition-colors shadow-md"
                >
                  <Phone className="w-4 h-4" />
                  <span>Agende sua Aula Grátis</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
