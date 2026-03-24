import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, X, LogIn, LogOut, User } from "lucide-react";
import { useAuth } from "@workspace/replit-auth-web";

const NAV_LINKS = [
  { name: "Inicio", href: "#inicio" },
  { name: "Catálogo", href: "#catalogo" },
  { name: "Formulario", href: "#formulario" },
  { name: "Contacto", href: "#contacto" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, isLoading, isAuthenticated, login, logout } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 80);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (href: string) => {
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const displayName = user?.firstName || user?.email?.split("@")[0] || "Mi Cuenta";

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "py-3 bg-background/90 backdrop-blur-lg border-b border-white/5 shadow-lg"
          : "py-6 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <div
          className="cursor-pointer"
          onClick={() => scrollTo("#inicio")}
        >
          <span className="font-serif text-2xl tracking-widest font-bold text-foreground">
            NIX <span className="text-primary">GLOBAL</span> TRADE
          </span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8">
          {NAV_LINKS.map((link) => (
            <button
              key={link.name}
              onClick={() => scrollTo(link.href)}
              className="text-sm tracking-wide text-foreground/80 hover:text-primary transition-colors duration-300"
            >
              {link.name}
            </button>
          ))}
          {isAuthenticated && (
            <button
              onClick={() => scrollTo("#mis-pedidos")}
              className="text-sm tracking-wide text-primary/80 hover:text-primary transition-colors duration-300 font-medium"
            >
              Mis Pedidos
            </button>
          )}

          {!isLoading && (
            isAuthenticated ? (
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm text-foreground/80">
                  <User className="w-3.5 h-3.5 text-primary" />
                  <span className="max-w-[120px] truncate">{displayName}</span>
                </div>
                <button
                  onClick={logout}
                  className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-full bg-white/5 border border-white/10 text-foreground/70 hover:border-destructive/40 hover:text-destructive transition-all duration-300"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Salir
                </button>
              </div>
            ) : (
              <button
                onClick={login}
                className="flex items-center gap-2 px-5 py-2 text-sm font-medium rounded-full bg-primary/10 text-primary border border-primary/20 hover:bg-primary hover:text-primary-foreground transition-all duration-300 shadow-[0_0_15px_rgba(212,175,55,0.15)]"
              >
                <LogIn className="w-4 h-4" />
                Iniciar Sesión
              </button>
            )
          )}
        </nav>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-foreground p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <motion.div
        initial={false}
        animate={{ height: isMobileMenuOpen ? "auto" : 0, opacity: isMobileMenuOpen ? 1 : 0 }}
        className="md:hidden overflow-hidden bg-background/95 backdrop-blur-xl border-b border-white/5"
      >
        <div className="px-4 pt-2 pb-6 flex flex-col space-y-4">
          {NAV_LINKS.map((link) => (
            <button
              key={link.name}
              onClick={() => scrollTo(link.href)}
              className="text-left text-lg py-2 text-foreground/80 hover:text-primary transition-colors border-b border-white/5"
            >
              {link.name}
            </button>
          ))}
          {isAuthenticated && (
            <button
              onClick={() => scrollTo("#mis-pedidos")}
              className="text-left text-lg py-2 text-primary font-medium border-b border-white/5"
            >
              Mis Pedidos
            </button>
          )}
          <div className="pt-2">
            {!isLoading && (
              isAuthenticated ? (
                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-2 text-sm text-foreground/70">
                    <User className="w-4 h-4 text-primary" />
                    <span>{displayName}</span>
                  </div>
                  <button
                    onClick={logout}
                    className="flex items-center gap-2 text-sm text-destructive/80"
                  >
                    <LogOut className="w-4 h-4" /> Cerrar Sesión
                  </button>
                </div>
              ) : (
                <button
                  onClick={login}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-primary/10 text-primary border border-primary/20 font-medium"
                >
                  <LogIn className="w-4 h-4" />
                  Iniciar Sesión
                </button>
              )
            )}
          </div>
        </div>
      </motion.div>
    </motion.header>
  );
}
