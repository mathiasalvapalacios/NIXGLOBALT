import { Link } from "wouter";
import { AlertCircle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background text-foreground">
      <div className="text-center">
        <div className="flex justify-center mb-6">
          <AlertCircle className="h-16 w-16 text-primary" />
        </div>
        <h1 className="text-4xl font-serif font-bold text-foreground mb-4">404</h1>
        <p className="text-muted-foreground font-light mb-8">La página que buscas no existe.</p>
        <Link href="/" className="px-6 py-3 rounded-full bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors">
          Volver al Inicio
        </Link>
      </div>
    </div>
  );
}
