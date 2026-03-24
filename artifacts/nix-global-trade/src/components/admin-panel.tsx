import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@workspace/replit-auth-web";
import {
  ShieldCheck,
  Package,
  Truck,
  CheckCircle2,
  Clock,
  XCircle,
  ChevronRight,
  RefreshCw,
  Edit2,
  Check,
  X,
  Search,
  User,
} from "lucide-react";

type AdminOrder = {
  id: number;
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
  updatedAt: string;
  userId: string;
  userEmail: string | null;
  userFirstName: string | null;
  userLastName: string | null;
};

const STEPS = [
  { key: "pending", label: "Pendiente", icon: Clock, color: "text-yellow-400", bg: "bg-yellow-400" },
  { key: "processing", label: "En Proceso", icon: Package, color: "text-blue-400", bg: "bg-blue-400" },
  { key: "shipped", label: "Enviado", icon: Truck, color: "text-cyan-400", bg: "bg-cyan-400" },
  { key: "delivered", label: "Entregado", icon: CheckCircle2, color: "text-green-400", bg: "bg-green-400" },
] as const;

type StepKey = typeof STEPS[number]["key"] | "cancelled";

function StatusStepper({
  order,
  onUpdate,
  updating,
}: {
  order: AdminOrder;
  onUpdate: (id: number, status: string) => Promise<void>;
  updating: boolean;
}) {
  const currentIndex = STEPS.findIndex(s => s.key === order.status);
  const isCancelled = order.status === "cancelled";

  return (
    <div className="flex flex-col gap-3">
      {/* Step pills */}
      <div className="flex items-center gap-1 flex-wrap">
        {STEPS.map((step, i) => {
          const Icon = step.icon;
          const isPast = i < currentIndex;
          const isCurrent = i === currentIndex;
          return (
            <div key={step.key} className="flex items-center">
              <div
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                  isCancelled
                    ? "opacity-30 border-white/5 text-muted-foreground"
                    : isCurrent
                    ? `${step.color} border-current bg-current/10`
                    : isPast
                    ? "text-muted-foreground border-white/10 bg-white/5"
                    : "text-muted-foreground/30 border-white/5"
                }`}
              >
                <Icon className="w-3 h-3" />
                {step.label}
              </div>
              {i < STEPS.length - 1 && (
                <ChevronRight className="w-3 h-3 text-white/10 mx-0.5 shrink-0" />
              )}
            </div>
          );
        })}
        {isCancelled && (
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border text-red-400 border-red-400/30 bg-red-400/10">
            <XCircle className="w-3 h-3" />
            Cancelado
          </div>
        )}
      </div>

      {/* Action buttons */}
      {!isCancelled && (
        <div className="flex items-center gap-2 flex-wrap">
          {currentIndex > 0 && (
            <button
              onClick={() => onUpdate(order.id, STEPS[currentIndex - 1].key)}
              disabled={updating}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-lg bg-white/5 border border-white/10 text-muted-foreground hover:text-foreground hover:border-white/20 transition-all disabled:opacity-40"
            >
              ← Retroceder
            </button>
          )}
          {currentIndex < STEPS.length - 1 && (
            <button
              onClick={() => onUpdate(order.id, STEPS[currentIndex + 1].key)}
              disabled={updating}
              className={`flex items-center gap-1.5 px-4 py-1.5 text-xs rounded-lg font-medium border transition-all disabled:opacity-40 ${
                STEPS[currentIndex + 1].color
              } border-current bg-current/10 hover:bg-current/20`}
            >
              Avanzar a {STEPS[currentIndex + 1].label} →
            </button>
          )}
          <button
            onClick={() => onUpdate(order.id, "cancelled")}
            disabled={updating}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-lg bg-red-400/5 border border-red-400/20 text-red-400/70 hover:text-red-400 hover:border-red-400/40 transition-all disabled:opacity-40"
          >
            <XCircle className="w-3 h-3" />
            Cancelar
          </button>
        </div>
      )}
      {isCancelled && (
        <button
          onClick={() => onUpdate(order.id, "pending")}
          disabled={updating}
          className="w-fit flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-lg bg-white/5 border border-white/10 text-muted-foreground hover:text-foreground transition-all"
        >
          Reactivar pedido
        </button>
      )}
    </div>
  );
}

function TrackingEditor({
  orderId,
  tracking,
  onUpdate,
}: {
  orderId: number;
  tracking: string;
  onUpdate: (id: number, tracking: string) => Promise<void>;
}) {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(tracking);
  const [saving, setSaving] = useState(false);

  const save = async () => {
    if (!value.trim() || value === tracking) { setEditing(false); return; }
    setSaving(true);
    await onUpdate(orderId, value.trim());
    setSaving(false);
    setEditing(false);
  };

  return editing ? (
    <div className="flex items-center gap-2">
      <input
        autoFocus
        value={value}
        onChange={e => setValue(e.target.value)}
        className="flex-1 bg-black/60 border border-primary/40 rounded-lg px-3 py-1.5 text-sm font-mono text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
        onKeyDown={e => { if (e.key === "Enter") save(); if (e.key === "Escape") setEditing(false); }}
      />
      <button onClick={save} disabled={saving} className="p-1.5 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors">
        <Check className="w-3.5 h-3.5" />
      </button>
      <button onClick={() => { setValue(tracking); setEditing(false); }} className="p-1.5 rounded-lg bg-white/5 text-muted-foreground hover:text-foreground transition-colors">
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  ) : (
    <div className="flex items-center gap-2 group">
      <span className="font-mono text-sm text-foreground/80 truncate">{tracking}</span>
      <button
        onClick={() => setEditing(true)}
        className="opacity-0 group-hover:opacity-100 p-1 rounded text-muted-foreground hover:text-primary transition-all"
      >
        <Edit2 className="w-3 h-3" />
      </button>
    </div>
  );
}

export function AdminPanel() {
  const { isAuthenticated } = useAuth();
  const [isAdmin, setIsAdmin] = useState(false);
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [fetching, setFetching] = useState(false);
  const [updatingId, setUpdatingId] = useState<number | null>(null);
  const [search, setSearch] = useState("");

  const checkAdmin = useCallback(async () => {
    if (!isAuthenticated) return;
    const res = await fetch("/api/admin/me", { credentials: "include" });
    const data = await res.json() as { isAdmin: boolean };
    setIsAdmin(data.isAdmin);
  }, [isAuthenticated]);

  const fetchOrders = useCallback(async () => {
    setFetching(true);
    try {
      const res = await fetch("/api/admin/orders", { credentials: "include" });
      if (!res.ok) return;
      const data = await res.json() as { orders: AdminOrder[] };
      setOrders(data.orders);
    } finally {
      setFetching(false);
    }
  }, []);

  useEffect(() => {
    checkAdmin();
  }, [checkAdmin]);

  useEffect(() => {
    if (isAdmin) fetchOrders();
  }, [isAdmin, fetchOrders]);

  const updateStatus = async (id: number, status: string) => {
    setUpdatingId(id);
    try {
      const res = await fetch(`/api/admin/orders/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ status }),
      });
      if (!res.ok) return;
      const data = await res.json() as { order: AdminOrder };
      setOrders(prev => prev.map(o => (o.id === id ? { ...o, ...data.order } : o)));
    } finally {
      setUpdatingId(null);
    }
  };

  const updateTracking = async (id: number, ebayTracking: string) => {
    const res = await fetch(`/api/admin/orders/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ ebayTracking }),
    });
    if (!res.ok) return;
    const data = await res.json() as { order: AdminOrder };
    setOrders(prev => prev.map(o => (o.id === id ? { ...o, ...data.order } : o)));
  };

  if (!isAuthenticated || !isAdmin) return null;

  const filtered = orders.filter(o => {
    const q = search.toLowerCase();
    return (
      !q ||
      o.fullName.toLowerCase().includes(q) ||
      o.productName.toLowerCase().includes(q) ||
      o.dni.includes(q) ||
      o.phone.includes(q) ||
      o.ebayTracking.toLowerCase().includes(q) ||
      (o.userEmail ?? "").toLowerCase().includes(q)
    );
  });

  return (
    <section id="admin" className="py-20 relative overflow-hidden border-t border-white/5">
      <div className="absolute right-0 top-0 w-[500px] h-[300px] bg-primary/3 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8 flex items-start justify-between gap-4 flex-wrap"
        >
          <div>
            <div className="flex items-center gap-2 mb-3">
              <ShieldCheck className="w-5 h-5 text-primary" />
              <p className="text-xs uppercase tracking-[0.3em] text-primary font-bold">Panel Admin</p>
            </div>
            <h2 className="text-4xl font-serif text-foreground">Gestión de Pedidos</h2>
            <p className="text-muted-foreground font-light mt-2">
              {orders.length} pedido{orders.length !== 1 ? "s" : ""} en total
            </p>
          </div>
          <button
            onClick={fetchOrders}
            disabled={fetching}
            className="flex items-center gap-2 px-4 py-2 text-sm rounded-xl bg-white/5 border border-white/10 text-muted-foreground hover:text-primary hover:border-primary/30 transition-all"
          >
            <RefreshCw className={`w-4 h-4 ${fetching ? "animate-spin" : ""}`} />
            Actualizar
          </button>
        </motion.div>

        {/* Search */}
        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground/50" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Buscar por nombre, DNI, teléfono, tracking..."
            className="w-full bg-black/40 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-foreground placeholder:text-muted-foreground/40 focus:outline-none focus:border-primary/40 transition-all"
          />
        </div>

        {/* Orders */}
        {fetching && orders.length === 0 ? (
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="glass-panel rounded-2xl h-40 animate-pulse border border-white/5" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            {search ? "Sin resultados para tu búsqueda." : "No hay pedidos aún."}
          </div>
        ) : (
          <div className="space-y-4">
            <AnimatePresence>
              {filtered.map((order, i) => (
                <motion.div
                  key={order.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className="glass-panel rounded-2xl border border-white/5 overflow-hidden"
                >
                  <div className="p-5 sm:p-6">
                    {/* Top row */}
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-mono text-muted-foreground/50">
                            #{String(order.id).padStart(4, "0")}
                          </span>
                          <span className="text-xs text-muted-foreground/30">·</span>
                          <span className="text-xs text-muted-foreground/50">
                            {new Date(order.createdAt).toLocaleDateString("es-PE", { day: "2-digit", month: "short", year: "numeric" })}
                          </span>
                        </div>
                        <h4 className="font-medium text-foreground text-base">
                          {order.productName}{" "}
                          <span className="text-xs text-muted-foreground font-mono font-normal">
                            {order.productStorage}
                          </span>
                        </h4>
                      </div>
                      <span className="text-primary font-serif font-bold shrink-0">S/ {order.productPrice}</span>
                    </div>

                    {/* Customer info */}
                    <div className="flex items-center gap-3 mb-4 bg-white/3 rounded-xl px-4 py-3 border border-white/5">
                      <User className="w-4 h-4 text-muted-foreground/60 shrink-0" />
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
                        <span className="text-foreground/90 font-medium">{order.fullName}</span>
                        <span className="font-mono text-muted-foreground text-xs">DNI: {order.dni}</span>
                        <span className="text-muted-foreground text-xs">{order.phone}</span>
                        {order.userEmail && (
                          <span className="text-muted-foreground/60 text-xs">{order.userEmail}</span>
                        )}
                      </div>
                    </div>

                    {/* Tracking editor */}
                    <div className="mb-4">
                      <p className="text-xs uppercase tracking-widest text-muted-foreground/50 mb-2">Tracking eBay</p>
                      <div className="bg-black/40 border border-white/10 rounded-xl px-4 py-2.5">
                        <TrackingEditor
                          orderId={order.id}
                          tracking={order.ebayTracking}
                          onUpdate={updateTracking}
                        />
                      </div>
                    </div>

                    {/* Status stepper */}
                    <StatusStepper
                      order={order}
                      onUpdate={updateStatus}
                      updating={updatingId === order.id}
                    />

                    {/* Comments */}
                    {order.comments && (
                      <div className="mt-4 pt-4 border-t border-white/5">
                        <p className="text-xs text-muted-foreground/50 mb-1">Comentarios del cliente</p>
                        <p className="text-sm text-foreground/70 font-light">{order.comments}</p>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  );
}
