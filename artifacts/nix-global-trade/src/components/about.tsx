import { motion } from "framer-motion";
import { ShieldCheck, Truck, Users } from "lucide-react";

export function About() {
  return (
    <section id="nosotros" className="py-24 md:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-sm uppercase tracking-[0.3em] text-primary font-bold mb-4">Sobre Nosotros</h2>
            <h3 className="text-4xl md:text-5xl font-serif text-foreground mb-8">
              Tu conexión directa con la <span className="italic text-primary/90">tecnología premium</span>.
            </h3>
            
            <div className="space-y-6 text-muted-foreground font-light leading-relaxed">
              <p>
                En NIX GLOBAL TRADE, nacimos con una misión clara: romper las barreras de precios en el mercado de smartphones en Perú. Entendemos que la tecnología de punta no debería ser un lujo inalcanzable.
              </p>
              <p>
                Nos especializamos en la importación directa de equipos Apple, operando sin intermediarios. Este modelo nos permite ofrecer los precios más competitivos del país, manteniendo intacta la garantía y calidad que nuestros clientes exigen.
              </p>
              <p>
                Cada dispositivo que entregamos representa nuestro compromiso con la excelencia, la transparencia y la satisfacción total. No solo vendemos teléfonos; entregamos confianza y exclusividad en cada caja.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="flex flex-col gap-2">
                <Users className="w-8 h-8 text-primary" strokeWidth={1.5} />
                <span className="font-serif text-2xl text-foreground">500+</span>
                <span className="text-xs uppercase tracking-wider text-muted-foreground">Clientes Satisfechos</span>
              </div>
              <div className="flex flex-col gap-2">
                <ShieldCheck className="w-8 h-8 text-primary" strokeWidth={1.5} />
                <span className="font-serif text-2xl text-foreground">100%</span>
                <span className="text-xs uppercase tracking-wider text-muted-foreground">Garantía Real</span>
              </div>
              <div className="flex flex-col gap-2">
                <Truck className="w-8 h-8 text-primary" strokeWidth={1.5} />
                <span className="font-serif text-2xl text-foreground">Todo el Perú</span>
                <span className="text-xs uppercase tracking-wider text-muted-foreground">Envíos Seguros</span>
              </div>
            </div>
          </motion.div>

          {/* Image Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-gradient-to-tr from-primary/20 to-transparent blur-2xl rounded-full opacity-50" />
            <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
              {/* iphone close up macro elegant */}
              <img 
                src="https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=800&q=80" 
                alt="iPhone Detail" 
                className="w-full h-auto object-cover scale-105 hover:scale-100 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
            </div>
            
            {/* Decorative element */}
            <div className="absolute -bottom-6 -left-6 w-32 h-32 border-l-2 border-b-2 border-primary/30 rounded-bl-3xl" />
            <div className="absolute -top-6 -right-6 w-32 h-32 border-r-2 border-t-2 border-primary/30 rounded-tr-3xl" />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
