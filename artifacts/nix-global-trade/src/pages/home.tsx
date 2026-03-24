import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Catalog } from "@/components/catalog";
import { Gallery } from "@/components/gallery";
import { Contact } from "@/components/contact";
import { Testimonials } from "@/components/testimonials";
import { MyOrders } from "@/components/my-orders";
import { AdminPanel } from "@/components/admin-panel";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans selection:bg-primary/30 selection:text-primary">
      <Navbar />

      <main>
        <Hero />
        <About />
        <Catalog />
        <Gallery />
        <Contact />
        <Testimonials />
        <MyOrders />
        <AdminPanel />
      </main>

      <Footer />
    </div>
  );
}
