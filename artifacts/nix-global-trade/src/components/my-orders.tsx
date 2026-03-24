import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@workspace/replit-auth-web";
import {
  Package,
  Truck,
  CheckCircle2,
  Clock,
  XCircle,
  Copy,
  Check,
  Smartphone,
  CalendarDays,
  ChevronDown,
  ChevronUp,
  RefreshCw,
} from "lucide-react";

type Order = {
  id: number;
  productId: string;
  productName: string;
  productStorage: string;
  productPrice: string;
  fullName: string;
  dni: string;
  phone: string;
  ebayTracking: string;
  comments: string | null;
  status: string;
  createdAt: string;
};

const STATUS_CONFIG: Record<string, { label: string; color: string; icon: React.ReactNode }> = {
  pending: {
    label: "Pendiente",
    color: "text-yellow-400 bg-yellow-400/10 border-yellow-400/20",
    icon: <Clock className="w-3.5 h-3.5" />,
  },
  processing: {
    label: "En Proceso",
    color: "text-blue-400 bg-blue-400/10 border-blue-400/20",
    icon: <Package className="w-3.5 h-3.5" />,
  },
  shipped: {
    label: "Enviado",
    color: "text-cyan-400 bg-cyan-400/10 border-cyan-400/20",
    icon: <Truck className="w-3.5 h-3.5" />,
  },
  delivered: {
    label: "Entregado",
    color: "text-green-400 bg-green-400/10 border-green-400/20",
    icon: <CheckCircle2 className="w-3.5 h-3.5" />,
  },
  cancelled: {
    label: "Cancelado",
    color: "text-red-400 bg-red-400/10 border-red-400/20",
    icon: <XCircle className="w-3.5 h-3.5" />,
  },
};

function TrackingBadge({ tracking }: { tracking: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(tracking);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex items-center gap-2 bg-black/40 border border-white/10 rounded-xl px-4 py-2.5 group">
      <Truck className="w-4 h-4 text-primary shrink-0" />
      <span className="font-mono text-sm text-foreground tracking-wide flex-1 truncate">{tracking}</span>
      <button
        onClick={copy}
        title="Copiar tracking"
        className="ml-1 text-muted-foreground hover:text-primary transition-colors shrink-0"
      >
        {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
      </button>
    </div>
  );
}

function OrderCard({ order, index }: { order: Order; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const status = STATUS_CONFIG[order.status] ?? STATUS_CONFIG.pending;

  const date = new Date(order.createdAt).toLocaleDateString("es-PE", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="glass-panel rounded-2xl overflow-hidden border border-white/5"
    >
      {/* Top accent line based on status */}
      <div
        className={`h-0.5 w-full ${
          order.status === "delivered"
            ? "bg-gradient-to-r from-green-500/60 via-green-400/40 to-transparent"
            : order.status === "shipped"
            ? "bg-gradient-to-r from-cyan-500/60 via-cyan-400/40 to-transparent"
            : order.status === "processing"
            ? "bg-gradient-to-r from-blue-500/60 via-blue-400/40 to-transparent"
            : order.status === "cancelled"
            ? "bg-gradient-to-r from-red-500/60 via-red-400/40 to-transparent"
            : "bg-gradient-to-r from-primary/60 via-primary/30 to-transparent"
        }`}
      />

      <div className="p-5 sm:p-6">
        {/* Header row */}
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 bg-primary/10 border border-primary/20 rounded-xl flex items-center justify-center shrink-0">
              <Smartphone className="w-5 h-5 text-primary" />
            </div>
            <div className="min-w-0">
              <h4 className="font-medium text-foreground text-base truncate">{order.productName}</h4>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-xs font-mono text-muted-foreground bg-white/5 px-1.5 py-0.5 rounded border border-white/10">
                  {order.productStorage}
                </span>
                <span className="text-xs text-primary font-serif font-bold">S/ {order.productPrice}</span>
              </div>
            </div>
          </div>

          <span
            className={`flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full border shrink-0 ${status.color}`}
          >
            {status.icon}
            {status.label}
          </span>
        </div>

        {/* Tracking */}
        <div className="mb-4">
          <p className="text-xs uppercase tracking-widest text-muted-foreground/70 mb-2 font-medium">
            Tracking eBay
          </p>
          <TrackingBadge tracking={order.ebayTracking} />
        </div>

        {/* Date + expand */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <CalendarDays className="w-3.5 h-3.5" />
            {date}
          </div>
          <button
            onClick={() => setExpanded(v => !v)}
            className="flex items-center gap-1 text-xs text-muted-foreground hover:text-primary transition-colors"
          >
            {expanded ? (
              <>
                Ocultar <ChevronUp className="w-3.5 h-3.5" />
              </>
            ) : (
              <>
                Ver detalles <ChevronDown className="w-3.5 h-3.5" />
              </>
            )}
          </button>
        </div>

        {/* Expanded details */}
        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden"
            >
              <div className="mt-4 pt-4 border-t border-white/5 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-xs text-muted-foreground/60 mb-1">Nombre</p>
                  <p className="text-foreground/90">{order.fullName}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground/60 mb-1">DNI</p>
                  <p className="text-foreground/90 font-mono">{order.dni}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground/60 mb-1">Teléfono</p>
                  <p className="text-foreground/90">{order.phone}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground/60 mb-1">Pedido #</p>
                  <p className="text-foreground/90 font-mono">#{String(order.id).padStart(4, "0")}</p>
                </div>
                {order.comments && (
                  <div className="col-span-full">
                    <p className="text-xs text-muted-foreground/60 mb-1">Comentarios</p>
                    <p className="text-foreground/80 font-light">{order.comments}</p>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export function MyOrders() {
  const { isAuthenticated, isLoading } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [fetching, setFetching] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchOrders = async () => {
    setFetching(true);
    setError(null);
    try {
      const res = await fetch("/api/orders", { credentials: "include" });
      if (!res.ok) throw new Error("Error al cargar pedidos");
      const data = await res.json() as { orders: Order[] };
      setOrders(data.orders);
    } catch {
      setError("No se pudieron cargar tus pedidos.");
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) fetchOrders();
  }, [isAuthenticated]);

  if (isLoading || !isAuthenticated) return null;

  return (
    <section id="mis-pedidos" className="py-20 relative overflow-hidden">
      <div className="absolute left-1/2 -translate-x-1/2 top-0 w-[600px] h-[300px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10 flex items-end justify-between"
        >
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-primary font-bold mb-3">Tu cuenta</p>
            <h2 className="text-4xl font-serif text-foreground">Mis Pedidos</h2>
            {orders.length > 0 && (
              <p className="text-muted-foreground font-light mt-2">
                {orders.length} pedido{orders.length !== 1 ? "s" : ""} registrado{orders.length !== 1 ? "s" : ""}
              </p>
            )}
          </div>
          <button
            onClick={fetchOrders}
            disabled={fetching}
            className="flex items-center gap-2 px-4 py-2 text-sm rounded-xl bg-white/5 border border-white/10 text-muted-foreground hover:text-primary hover:border-primary/30 transition-all disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${fetching ? "animate-spin" : ""}`} />
            Actualizar
          </button>
        </motion.div>

        {/* States */}
        {fetching && orders.length === 0 ? (
          <div className="space-y-4">
            {[...Array(2)].map((_, i) => (
              <div key={i} className="glass-panel rounded-2xl h-36 animate-pulse border border-white/5" />
            ))}
          </div>
        ) : error ? (
          <div className="text-center py-12 text-muted-foreground">
            <p className="mb-4">{error}</p>
            <button
              onClick={fetchOrders}
              className="px-5 py-2 rounded-xl bg-primary/10 border border-primary/20 text-primary text-sm hover:bg-primary hover:text-primary-foreground transition-all"
            >
              Reintentar
            </button>
          </div>
        ) : orders.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-5">
              <Package className="w-7 h-7 text-muted-foreground/50" />
            </div>
            <p className="text-muted-foreground font-light">Aún no tienes pedidos registrados.</p>
            <button
              onClick={() => document.querySelector("#formulario")?.scrollIntoView({ behavior: "smooth" })}
              className="mt-5 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary/10 border border-primary/20 text-primary text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-all"
            >
              Hacer mi primer pedido
            </button>
          </motion.div>
        ) : (
          <div className="space-y-4">
            {orders.map((order, i) => (
              <OrderCard key={order.id} order={order} index={i} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
