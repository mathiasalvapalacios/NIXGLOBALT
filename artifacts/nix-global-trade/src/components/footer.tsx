import { Instagram, Facebook, MessageCircle } from "lucide-react";

export function Footer() {
  const scrollTo = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-[#121212] pt-20 pb-10 border-t border-white/5 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-8 mb-16">
          
          {/* Column 1 */}
          <div>
            <span className="font-serif text-2xl tracking-widest font-bold text-foreground block mb-6">
              NIX <span className="text-primary">GLOBAL</span> TRADE
            </span>
            <p className="text-muted-foreground font-light text-sm leading-relaxed mb-6 max-w-sm">
              Tu proveedor de confianza para equipos Apple en Perú. Importación directa, precios justos y garantía total en cada compra.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-all duration-300">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-all duration-300">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground transition-all duration-300">
                <MessageCircle size={18} />
              </a>
            </div>
          </div>

          {/* Column 2 */}
          <div className="lg:mx-auto">
            <h4 className="text-foreground font-medium tracking-wide mb-6 uppercase text-sm">Enlaces Rápidos</h4>
            <ul className="space-y-4 text-sm font-light">
              <li><button onClick={() => scrollTo("#inicio")} className="text-muted-foreground hover:text-primary transition-colors">Inicio</button></li>
              <li><button onClick={() => scrollTo("#nosotros")} className="text-muted-foreground hover:text-primary transition-colors">Nosotros</button></li>
              <li><button onClick={() => scrollTo("#catalogo")} className="text-muted-foreground hover:text-primary transition-colors">Catálogo</button></li>
              <li><button onClick={() => scrollTo("#formulario")} className="text-muted-foreground hover:text-primary transition-colors">Formulario</button></li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h4 className="text-foreground font-medium tracking-wide mb-6 uppercase text-sm">Newsletter</h4>
            <p className="text-muted-foreground font-light text-sm mb-4">Recibe nuestras promociones especiales y novedades antes que nadie.</p>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Tu correo electrónico" 
                className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary transition-all"
              />
              <button 
                type="submit"
                className="px-6 rounded-lg bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors text-sm"
              >
                Unirse
              </button>
            </form>
          </div>

        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground font-light">
            © 2025 NIX GLOBAL TRADE. Todos los derechos reservados.
          </p>
          
          <div className="flex items-center gap-4 text-xs font-light text-muted-foreground/60">
            <span>Visa</span>
            <span>Mastercard</span>
            <span>Yape</span>
            <span>Plin</span>
          </div>

          <p className="text-xs text-muted-foreground font-light">
            Diseñado por <span className="text-primary">NIX GLOBAL TRADE</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
