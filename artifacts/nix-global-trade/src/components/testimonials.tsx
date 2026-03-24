import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, Star } from "lucide-react";

const TESTIMONIALS = [
  {
    id: 1,
    text: "Excelente servicio, mi iPhone llegó en perfectas condiciones y al mejor precio del mercado. 100% recomendado!",
    author: "Carlos Mendoza",
    location: "Lima"
  },
  {
    id: 2,
    text: "Compré mi iPhone 15 Pro aquí y quedé encantada. El precio era mucho más bajo que en cualquier tienda.",
    author: "María García",
    location: "Miraflores"
  },
  {
    id: 3,
    text: "Rápido, confiable y con garantía real. Ya van 3 iPhones que compro con NIX GLOBAL TRADE.",
    author: "Roberto Silva",
    location: "San Isidro"
  },
  {
    id: 4,
    text: "El tracking de eBay me dio mucha confianza. Pude seguir mi pedido en todo momento.",
    author: "Ana Torres",
    location: "Surco"
  }
];

export function Testimonials() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-24 bg-[#0a0a0a] border-t border-b border-white/5 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03] pointer-events-none mix-blend-overlay" />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <Quote className="w-16 h-16 mx-auto text-primary/20 mb-8" />
        
        <div className="h-[200px] md:h-[160px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="w-full"
            >
              <div className="flex justify-center gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-xl md:text-2xl font-serif text-white/90 leading-relaxed mb-6 italic">
                "{TESTIMONIALS[current].text}"
              </p>
              <div>
                <h4 className="text-foreground font-medium">{TESTIMONIALS[current].author}</h4>
                <span className="text-sm text-primary/80 font-light">{TESTIMONIALS[current].location}</span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex justify-center gap-2 mt-8 mb-12">
          {TESTIMONIALS.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrent(idx)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                current === idx ? "bg-primary w-6" : "bg-white/20 hover:bg-white/40"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

        <button className="px-8 py-3 rounded-full font-medium tracking-wide border border-white/20 bg-transparent text-foreground hover:bg-white/5 hover:border-white/40 transition-all duration-300 text-sm">
          Déjanos tu reseña
        </button>
      </div>
    </section>
  );
}
