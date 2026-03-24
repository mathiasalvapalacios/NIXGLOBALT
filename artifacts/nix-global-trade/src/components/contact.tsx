import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { PhoneCall, Mail, Clock, CheckCircle2, ChevronDown, Smartphone, LogIn, Lock } from "lucide-react";
import { useAuth } from "@workspace/replit-auth-web";

const PRODUCTS = [
  { id: "iphone-16-pro-max", name: "iPhone 16 Pro Max", storage: "256GB", price: "4,299" },
  { id: "iphone-16-pro", name: "iPhone 16 Pro", storage: "128GB", price: "3,799" },
  { id: "iphone-16-plus", name: "iPhone 16 Plus", storage: "128GB", price: "3,199" },
  { id: "iphone-15-pro-max", name: "iPhone 15 Pro Max", storage: "256GB", price: "3,699" },
  { id: "iphone-15-pro", name: "iPhone 15 Pro", storage: "128GB", price: "3,299" },
  { id: "iphone-15", name: "iPhone 15", storage: "256GB", price: "2,799" },
  { id: "iphone-14-pro", name: "iPhone 14 Pro", storage: "128GB", price: "2,499" },
  { id: "iphone-14", name: "iPhone 14", storage: "128GB", price: "1,999" },
];

const formSchema = z.object({
  product: z.string().min(1, { message: "Selecciona un equipo" }),
  name: z.string().min(2, { message: "Nombre muy corto" }),
  dni: z.string().length(8, { message: "El DNI debe tener 8 dígitos" }).regex(/^\d+$/, { message: "Solo números" }),
  phone: z.string().min(9, { message: "Teléfono no válido" }),
  tracking: z.string().min(3, { message: "Ingrese el tracking de eBay" }),
  comments: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

export function Contact({ preselectedProduct }: { preselectedProduct?: string }) {
  const { isAuthenticated, isLoading, login } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<typeof PRODUCTS[0] | null>(
    preselectedProduct ? PRODUCTS.find(p => p.id === preselectedProduct) ?? null : null
  );

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      product: preselectedProduct ?? "",
      name: "",
      dni: "",
      phone: "",
      tracking: "",
      comments: "",
    }
  });

  useEffect(() => {
    const handler = (e: Event) => {
      const { productId } = (e as CustomEvent).detail;
      const found = PRODUCTS.find(p => p.id === productId);
      if (found) {
        setSelectedProduct(found);
        form.setValue("product", found.id, { shouldValidate: true });
        setDropdownOpen(false);
      }
    };
    window.addEventListener("selectProduct", handler);
    return () => window.removeEventListener("selectProduct", handler);
  }, [form]);

  const onSubmit = async (data: FormValues) => {
    if (!isAuthenticated) {
      login();
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const product = PRODUCTS.find(p => p.id === data.product);
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          productId: data.product,
          productName: product?.name ?? data.product,
          productStorage: product?.storage ?? "",
          productPrice: product?.price ?? "",
          fullName: data.name,
          dni: data.dni,
          phone: data.phone,
          ebayTracking: data.tracking,
          comments: data.comments ?? null,
        }),
      });

      if (!response.ok) {
        const err = await response.json().catch(() => ({}));
        throw new Error((err as { error?: string }).error ?? "Error al enviar el pedido");
      }

      setIsSuccess(true);
      form.reset();
      setSelectedProduct(null);
      setTimeout(() => setIsSuccess(false), 6000);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Error desconocido. Intenta de nuevo.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSelectProduct = (product: typeof PRODUCTS[0]) => {
    setSelectedProduct(product);
    form.setValue("product", product.id, { shouldValidate: true });
    setDropdownOpen(false);
  };

  return (
    <section id="formulario" className="py-24 relative overflow-hidden">
      <div className="absolute -right-[20%] top-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

          {/* Form Side */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-panel rounded-3xl p-8 md:p-10 relative overflow-visible"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-[#F3E5AB] to-primary rounded-t-3xl" />

            <h3 className="text-3xl font-serif text-foreground mb-2">Inicia tu Pedido</h3>
            <p className="text-muted-foreground font-light mb-8">Selecciona tu equipo y completa tus datos para procesar tu importación.</p>

            {isSuccess ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center text-center py-12"
              >
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle2 className="w-10 h-10 text-primary" />
                </div>
                <h4 className="text-2xl font-serif text-foreground mb-2">¡Pedido Registrado!</h4>
                <p className="text-muted-foreground font-light">Tu pedido fue guardado exitosamente. Nos contactaremos contigo en breve para confirmar.</p>
              </motion.div>
            ) : !isLoading && !isAuthenticated ? (
              /* Not logged in — prompt to login */
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center text-center py-10"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-5 border border-primary/20">
                  <Lock className="w-7 h-7 text-primary" />
                </div>
                <h4 className="text-xl font-serif text-foreground mb-3">Inicia sesión para realizar tu pedido</h4>
                <p className="text-muted-foreground font-light mb-8 max-w-xs">
                  Necesitas una cuenta para guardar y gestionar tus pedidos de importación.
                </p>
                <button
                  onClick={login}
                  className="flex items-center gap-2 px-8 py-4 rounded-xl font-medium tracking-wide bg-gradient-to-r from-primary to-[#B8860B] text-primary-foreground shadow-lg hover:shadow-primary/25 transition-all duration-300"
                >
                  <LogIn className="w-5 h-5" />
                  Iniciar Sesión / Crear Cuenta
                </button>
                <p className="text-xs text-muted-foreground/60 mt-4">Es gratis y tarda menos de un minuto</p>
              </motion.div>
            ) : (
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">

                {/* Product Selector */}
                <div className="relative">
                  <label className="block text-sm font-medium text-foreground/80 mb-1.5">
                    Equipo a Solicitar
                  </label>
                  <button
                    type="button"
                    onClick={() => setDropdownOpen(prev => !prev)}
                    className={`w-full bg-black/40 border rounded-xl px-4 py-3 text-left flex items-center justify-between transition-all focus:outline-none ${
                      dropdownOpen
                        ? "border-primary ring-1 ring-primary"
                        : selectedProduct
                        ? "border-primary/40"
                        : "border-white/10 hover:border-white/20"
                    }`}
                  >
                    {selectedProduct ? (
                      <div className="flex items-center gap-3 flex-1 min-w-0">
                        <Smartphone className="w-4 h-4 text-primary shrink-0" />
                        <span className="text-foreground font-medium truncate">{selectedProduct.name}</span>
                        <span className="text-xs text-muted-foreground bg-white/5 px-2 py-0.5 rounded-md border border-white/10 font-mono shrink-0">{selectedProduct.storage}</span>
                        <span className="ml-auto text-primary font-serif font-bold text-sm shrink-0">S/ {selectedProduct.price}</span>
                      </div>
                    ) : (
                      <span className="text-muted-foreground/50">Selecciona un iPhone...</span>
                    )}
                    <ChevronDown
                      className={`w-4 h-4 text-muted-foreground ml-2 shrink-0 transition-transform duration-200 ${dropdownOpen ? "rotate-180" : ""}`}
                    />
                  </button>

                  <AnimatePresence>
                    {dropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -8, scaleY: 0.95 }}
                        animate={{ opacity: 1, y: 0, scaleY: 1 }}
                        exit={{ opacity: 0, y: -8, scaleY: 0.95 }}
                        transition={{ duration: 0.15, ease: "easeOut" }}
                        style={{ transformOrigin: "top" }}
                        className="absolute left-0 right-0 mt-2 bg-[#111111] border border-white/10 rounded-2xl shadow-2xl shadow-black/60 z-50 overflow-hidden"
                      >
                        <div className="p-2 max-h-72 overflow-y-auto">
                          {PRODUCTS.map((product, i) => (
                            <motion.button
                              key={product.id}
                              type="button"
                              initial={{ opacity: 0, x: -8 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: i * 0.03 }}
                              onClick={() => handleSelectProduct(product)}
                              className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 group text-left ${
                                selectedProduct?.id === product.id
                                  ? "bg-primary/15 border border-primary/30"
                                  : "hover:bg-white/5 border border-transparent"
                              }`}
                            >
                              <div className="flex items-center gap-3">
                                <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                                  selectedProduct?.id === product.id ? "bg-primary/20" : "bg-white/5 group-hover:bg-white/10"
                                }`}>
                                  <Smartphone className={`w-4 h-4 ${selectedProduct?.id === product.id ? "text-primary" : "text-muted-foreground"}`} />
                                </div>
                                <div>
                                  <p className={`text-sm font-medium leading-tight ${selectedProduct?.id === product.id ? "text-primary" : "text-foreground"}`}>
                                    {product.name}
                                  </p>
                                  <p className="text-xs text-muted-foreground font-mono mt-0.5">{product.storage}</p>
                                </div>
                              </div>
                              <span className={`text-sm font-serif font-bold shrink-0 ${selectedProduct?.id === product.id ? "text-primary" : "text-muted-foreground group-hover:text-primary"} transition-colors`}>
                                S/ {product.price}
                              </span>
                            </motion.button>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {form.formState.errors.product && (
                    <span className="text-destructive text-xs mt-1 block">{form.formState.errors.product.message}</span>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground/80 mb-1.5">Nombre y Apellido</label>
                  <input
                    {...form.register("name")}
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                    placeholder="Ej. Juan Pérez"
                  />
                  {form.formState.errors.name && (
                    <span className="text-destructive text-xs mt-1 block">{form.formState.errors.name.message}</span>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-foreground/80 mb-1.5">DNI</label>
                    <input
                      {...form.register("dni")}
                      maxLength={8}
                      className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                      placeholder="8 dígitos"
                    />
                    {form.formState.errors.dni && (
                      <span className="text-destructive text-xs mt-1 block">{form.formState.errors.dni.message}</span>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground/80 mb-1.5">Número de Teléfono</label>
                    <input
                      {...form.register("phone")}
                      type="tel"
                      className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all"
                      placeholder="+51 999 999 999"
                    />
                    {form.formState.errors.phone && (
                      <span className="text-destructive text-xs mt-1 block">{form.formState.errors.phone.message}</span>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground/80 mb-1.5">Tracking de eBay</label>
                  <input
                    {...form.register("tracking")}
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all font-mono text-sm"
                    placeholder="Ej. 1Z9999999999999999"
                  />
                  {form.formState.errors.tracking && (
                    <span className="text-destructive text-xs mt-1 block">{form.formState.errors.tracking.message}</span>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground/80 mb-1.5">
                    Comentarios <span className="text-muted-foreground/50 text-xs font-normal">(Opcional)</span>
                  </label>
                  <textarea
                    {...form.register("comments")}
                    rows={3}
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none"
                    placeholder="Alguna instrucción adicional..."
                  />
                </div>

                {submitError && (
                  <div className="px-4 py-3 rounded-xl bg-destructive/10 border border-destructive/30 text-destructive text-sm">
                    {submitError}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-xl font-medium tracking-wide bg-gradient-to-r from-primary to-[#B8860B] text-primary-foreground shadow-lg hover:shadow-primary/25 disabled:opacity-70 disabled:cursor-not-allowed transition-all duration-300 mt-2 flex justify-center items-center gap-2"
                >
                  {isSubmitting ? (
                    <span className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                  ) : (
                    <>
                      Confirmar Pedido
                      {selectedProduct && (
                        <span className="text-primary-foreground/70 text-sm font-normal">— {selectedProduct.name}</span>
                      )}
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>

          {/* Info Side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col justify-center"
            id="contacto"
          >
            <h2 className="text-sm uppercase tracking-[0.3em] text-primary font-bold mb-4">Contacto</h2>
            <h3 className="text-4xl font-serif text-foreground mb-8">Estamos para ayudarte</h3>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0 border border-primary/20">
                  <PhoneCall className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="text-lg font-medium text-foreground mb-1">Llámanos</h4>
                  <p className="text-muted-foreground font-light mb-3">Atención personalizada para tus dudas.</p>
                  <a
                    href="tel:+51987654321"
                    className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/5 border border-white/10 hover:bg-primary hover:border-primary hover:text-primary-foreground transition-all duration-300 text-sm font-medium"
                  >
                    +51 987 654 321
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0 border border-primary/20">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="text-lg font-medium text-foreground mb-1">Escríbenos</h4>
                  <p className="text-muted-foreground font-light mb-1">Respondemos en menos de 24 horas.</p>
                  <a href="mailto:contacto@nixglobaltrade.com" className="text-primary hover:underline font-light">contacto@nixglobaltrade.com</a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0 border border-primary/20">
                  <Clock className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="text-lg font-medium text-foreground mb-1">Horario de Atención</h4>
                  <p className="text-muted-foreground font-light">Lunes - Sábado<br />9:00 AM - 8:00 PM</p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
