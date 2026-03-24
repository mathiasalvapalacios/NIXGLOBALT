import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { PhoneCall, MapPin, Mail, Clock, CheckCircle2 } from "lucide-react";

const formSchema = z.object({
  name: z.string().min(2, { message: "Nombre muy corto" }),
  dni: z.string().length(8, { message: "El DNI debe tener 8 dígitos" }).regex(/^\d+$/, { message: "Solo números" }),
  phone: z.string().min(9, { message: "Teléfono no válido" }),
  tracking: z.string().min(3, { message: "Ingrese el tracking de eBay" }),
  comments: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      dni: "",
      phone: "",
      tracking: "",
      comments: "",
    }
  });

  const onSubmit = (data: FormValues) => {
    setIsSubmitting(true);
    // Simulate network request
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      form.reset();
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1500);
  };

  return (
    <section id="formulario" className="py-24 relative overflow-hidden">
      {/* Decorative gradient */}
      <div className="absolute -right-[20%] top-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Form Side */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-panel rounded-3xl p-8 md:p-10 relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-[#F3E5AB] to-primary" />
            
            <h3 className="text-3xl font-serif text-foreground mb-2">Inicia tu Pedido</h3>
            <p className="text-muted-foreground font-light mb-8">Completa tus datos para procesar tu importación con el tracking de eBay.</p>

            {isSuccess ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center text-center py-12 h-full"
              >
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle2 className="w-10 h-10 text-primary" />
                </div>
                <h4 className="text-2xl font-serif text-foreground mb-2">¡Formulario Enviado!</h4>
                <p className="text-muted-foreground font-light">Nos contactaremos contigo en breve para confirmar tu pedido.</p>
              </motion.div>
            ) : (
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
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
                  <label className="block text-sm font-medium text-foreground/80 mb-1.5">Comentarios <span className="text-muted-foreground/50 text-xs font-normal">(Opcional)</span></label>
                  <textarea
                    {...form.register("comments")}
                    rows={3}
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all resize-none"
                    placeholder="Alguna instrucción adicional..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-xl font-medium tracking-wide bg-gradient-to-r from-primary to-[#B8860B] text-primary-foreground shadow-lg hover:shadow-primary/25 disabled:opacity-70 disabled:cursor-not-allowed transition-all duration-300 mt-2 flex justify-center items-center"
                >
                  {isSubmitting ? (
                    <span className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                  ) : (
                    "Confirmar Envío"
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
                  <p className="text-muted-foreground font-light">Lunes - Sábado<br/>9:00 AM - 8:00 PM</p>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
