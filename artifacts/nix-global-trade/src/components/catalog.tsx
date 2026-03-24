import { motion } from "framer-motion";
import { Battery, Camera, Cpu } from "lucide-react";

const PRODUCTS = [
  {
    id: "iphone-16-pro-max",
    name: "iPhone 16 Pro Max",
    storage: "256GB",
    price: "4,299",
    desc: "Titanio de grado aeroespacial, cámara 48MP con zoom 5x, chip A18 Pro",
    highlights: ["Titanio", "Zoom 5x", "A18 Pro"]
  },
  {
    id: "iphone-16-pro",
    name: "iPhone 16 Pro",
    storage: "128GB",
    price: "3,799",
    desc: "Display Super Retina XDR 6.3\", ProMotion 120Hz, acción de cámara",
    highlights: ["6.3\" 120Hz", "Acción", "A18 Pro"]
  },
  {
    id: "iphone-16-plus",
    name: "iPhone 16 Plus",
    storage: "128GB",
    price: "3,199",
    desc: "Batería de larga duración, pantalla 6.7\", chip A18 potente",
    highlights: ["Batería Plus", "6.7\"", "A18"]
  },
  {
    id: "iphone-15-pro-max",
    name: "iPhone 15 Pro Max",
    storage: "256GB",
    price: "3,699",
    desc: "Diseño titanio, Dynamic Island, cámara periscópica 5x zoom",
    highlights: ["Titanio", "Zoom 5x", "A17 Pro"]
  },
  {
    id: "iphone-15-pro",
    name: "iPhone 15 Pro",
    storage: "128GB",
    price: "3,299",
    desc: "USB-C, chip A17 Pro, botón de Acción personalizable",
    highlights: ["USB-C", "Acción", "A17 Pro"]
  },
  {
    id: "iphone-15",
    name: "iPhone 15",
    storage: "256GB",
    price: "2,799",
    desc: "Dynamic Island, cámara 48MP principal, USB-C incluido",
    highlights: ["Dynamic Is.", "48MP", "USB-C"]
  },
  {
    id: "iphone-14-pro",
    name: "iPhone 14 Pro",
    storage: "128GB",
    price: "2,499",
    desc: "Always-On Display, isla dinámica, cámara 48MP",
    highlights: ["Always-On", "48MP", "A16"]
  },
  {
    id: "iphone-14",
    name: "iPhone 14",
    storage: "128GB",
    price: "1,999",
    desc: "Cámara frontal con autoenfoque, chip A15, diseño resistente",
    highlights: ["Autoenfoque", "A15", "Ceramic Sh."]
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

export function Catalog() {
  const scrollToForm = (productId: string) => {
    window.dispatchEvent(new CustomEvent("selectProduct", { detail: { productId } }));
    const element = document.querySelector("#formulario");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="catalogo" className="py-24 bg-[#0a0a0a] relative border-t border-b border-white/5">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-primary/5 blur-[120px] pointer-events-none rounded-full" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm uppercase tracking-[0.3em] text-primary font-bold mb-4"
          >
            Nuestro Catálogo
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-serif text-foreground"
          >
            Equipos Disponibles
          </motion.h3>
          <motion.div 
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="h-px w-24 bg-primary mx-auto mt-6"
          />
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6"
        >
          {PRODUCTS.map((product) => (
            <motion.div 
              key={product.id}
              variants={itemVariants}
              className="group relative bg-card rounded-2xl p-6 border border-white/5 hover:border-primary/40 transition-all duration-500 hover:shadow-[0_10px_30px_-10px_rgba(212,175,55,0.15)] flex flex-col justify-between"
            >
              <div className="absolute top-0 right-0 p-6 pointer-events-none overflow-hidden rounded-tr-2xl">
                <div className="w-24 h-24 bg-primary/10 rounded-full blur-2xl group-hover:bg-primary/20 transition-all duration-500 translate-x-1/2 -translate-y-1/2" />
              </div>

              <div>
                <div className="flex justify-between items-start mb-4">
                  <h4 className="text-xl font-serif font-bold text-foreground pr-4 leading-tight">
                    {product.name}
                  </h4>
                  <div className="px-2 py-1 rounded-md bg-white/5 border border-white/10 text-xs font-mono text-muted-foreground whitespace-nowrap">
                    {product.storage}
                  </div>
                </div>
                
                <p className="text-sm text-muted-foreground font-light leading-relaxed mb-6 h-[60px]">
                  {product.desc}
                </p>

                <div className="flex items-center gap-4 mb-6">
                  <div className="flex flex-col items-center gap-1">
                    <Battery className="w-4 h-4 text-primary/70" />
                    <span className="text-[10px] text-muted-foreground uppercase">{product.highlights[0]}</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <Camera className="w-4 h-4 text-primary/70" />
                    <span className="text-[10px] text-muted-foreground uppercase">{product.highlights[1]}</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <Cpu className="w-4 h-4 text-primary/70" />
                    <span className="text-[10px] text-muted-foreground uppercase">{product.highlights[2]}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-end justify-between mt-auto pt-6 border-t border-white/5">
                <div className="flex flex-col">
                  <span className="text-xs uppercase tracking-wider text-muted-foreground mb-1">Precio Final</span>
                  <span className="text-2xl font-serif font-bold text-primary">S/ {product.price}</span>
                </div>
                <button
                  onClick={() => scrollToForm(product.id)}
                  className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300"
                  aria-label="Solicitar"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
