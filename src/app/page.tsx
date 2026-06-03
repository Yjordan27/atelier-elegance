
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  CheckCircle2, 
  Clock, 
  Heart, 
  Palette, 
  Star,
  ChevronRight,
  Scissors,
  Mail,
  Phone,
  Users
} from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function Home() {
  const heroImg = PlaceHolderImages.find(img => img.id === 'hero-bg');
  const catalogSamples = PlaceHolderImages.filter(img => img.id.startsWith('catalog-')).slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col font-body bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={heroImg?.imageUrl || ""}
            alt={heroImg?.description || "Hero"}
            fill
            className="object-cover brightness-[0.5] contrast-[1.1]"
            priority
            data-ai-hint="sewing tailor workshop"
          />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl space-y-8">
            <h1 className="text-5xl md:text-7xl font-bold text-white font-headline leading-tight">
              Maestría en Hilo, <span className="text-accent italic">Elegancia Verde y Blanca</span>.
            </h1>
            <p className="text-xl text-white/90 font-body max-w-xl">
              Desde uniformes estudiantiles de gala hasta vestidos personalizados. Unimos la tradición de la costura con la visión moderna de TramaPro.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link href="/dashboard/client/orders/new">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8 py-7 h-auto font-bold rounded-xl shadow-2xl shadow-black/40 border border-white/10">
                  Iniciar un Pedido
                  <ChevronRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link href="/catalog">
                <Button size="lg" variant="outline" className="bg-white/10 text-white border-white/30 hover:bg-white/20 text-lg px-8 py-7 h-auto font-bold rounded-xl backdrop-blur-md">
                  Explorar Diseños
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Teaser */}
      <section className="py-32 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-end justify-between mb-20 gap-4">
            <div className="max-w-2xl space-y-4">
              <h2 className="text-4xl font-bold font-headline text-primary">Nuestras Especialidades</h2>
              <p className="text-muted-foreground">Expertos en confección artesanal con materiales de primera calidad para cada necesidad.</p>
            </div>
            <Link href="/services">
              <Button variant="outline" className="rounded-xl font-bold h-12 border-primary/20 text-primary hover:bg-primary/5">Ver todos los servicios</Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Alta Costura", icon: Palette, desc: "Vestidos y trajes únicos diseñados exclusivamente a tu medida." },
              { title: "Uniformes Escolares", icon: Users, desc: "Fabricación de uniformes estudiantiles duraderos con acabados de gala." },
              { title: "Bordados de Autor", icon: Star, desc: "Escudos y diseños artísticos con hilos de la mejor calidad." },
              { title: "Sastrería y Arreglos", icon: Scissors, desc: "Ajustes precisos para que tus prendas favoritas luzcan perfectas." }
            ].map((service, idx) => (
              <Card key={idx} className="border-none shadow-xl shadow-primary/5 hover:-translate-y-2 transition-all duration-300 rounded-[2rem] bg-background/30">
                <CardContent className="pt-10 pb-8 text-center space-y-5">
                  <div className="w-16 h-16 bg-white rounded-[1.25rem] flex items-center justify-center mx-auto text-primary shadow-sm border border-border/50">
                    <service.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold font-headline text-primary">{service.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed px-2">{service.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Highlighted Catalog */}
      <section className="py-32 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
            <div className="space-y-4">
              <h2 className="text-4xl font-bold font-headline text-primary">Nuestras Creaciones</h2>
              <p className="text-muted-foreground max-w-md">Una galería de nuestra dedicación y maestría en cada puntada.</p>
            </div>
            <Link href="/catalog">
              <Button variant="link" className="text-primary font-bold text-lg group">
                Explorar catálogo completo
                <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {catalogSamples.map((item, idx) => (
              <div key={idx} className="group relative rounded-[2.5rem] overflow-hidden aspect-[4/5] shadow-2xl border border-white">
                <Image
                  src={item.imageUrl}
                  alt={item.description}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-10 text-white">
                  <h4 className="text-2xl font-bold font-headline mb-3">{item.description}</h4>
                  <div className="flex gap-2">
                    <span className="text-[10px] bg-accent/20 border border-accent/30 rounded-full px-3 py-1 font-bold tracking-widest uppercase">Hecho a Mano</span>
                    <span className="text-[10px] bg-white/10 border border-white/20 rounded-full px-3 py-1 font-bold tracking-widest uppercase">Colección 2024</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-primary text-primary-foreground pt-24 pb-12 mt-auto border-t border-white/5">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
            <div className="space-y-8">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-accent rounded-xl">
                  <Scissors className="w-8 h-8 text-accent-foreground" />
                </div>
                <span className="font-headline text-3xl font-bold tracking-tight">TramaPro</span>
              </div>
              <p className="text-primary-foreground/70 text-sm leading-relaxed">Especialistas en uniformes estudiantiles de gala, bordados finos y alta costura. Transformamos textiles en identidad.</p>
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-all cursor-pointer">
                  <span className="font-bold text-xs">FB</span>
                </div>
                <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-accent hover:text-accent-foreground transition-all cursor-pointer">
                  <span className="font-bold text-xs">IG</span>
                </div>
              </div>
            </div>
            
            <div className="space-y-8">
              <h4 className="text-xl font-bold font-headline border-b border-white/10 pb-4">Navegación</h4>
              <ul className="space-y-4 text-primary-foreground/70 text-sm font-medium">
                <li><Link href="/catalog" className="hover:text-accent transition-colors">Catálogo Público</Link></li>
                <li><Link href="/services" className="hover:text-accent transition-colors">Servicios Textiles</Link></li>
                <li><Link href="/about" className="hover:text-accent transition-colors">Sobre el Taller</Link></li>
                <li><Link href="/contact" className="hover:text-accent transition-colors">Contacto Directo</Link></li>
              </ul>
            </div>
            
            <div className="space-y-8">
              <h4 className="text-xl font-bold font-headline border-b border-white/10 pb-4">Contacto</h4>
              <ul className="space-y-4 text-primary-foreground/70 text-sm">
                <li className="flex gap-4 items-center">
                  <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-accent">
                    <Phone className="w-4 h-4" />
                  </div>
                  <span>+1 234 567 890</span>
                </li>
                <li className="flex gap-4 items-center">
                  <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-accent">
                    <Mail className="w-4 h-4" />
                  </div>
                  <span>taller@tramapro.com</span>
                </li>
                <li className="pl-12">Calle de la Moda #123, Ciudad Textil</li>
              </ul>
            </div>

            <div className="space-y-8">
              <h4 className="text-xl font-bold font-headline border-b border-white/10 pb-4">Atención</h4>
              <ul className="space-y-4 text-primary-foreground/70 text-sm">
                <li className="flex justify-between"><span>Lun - Vie:</span> <span className="text-accent font-bold">8:00 - 18:00</span></li>
                <li className="flex justify-between"><span>Sábados:</span> <span className="text-accent font-bold">9:00 - 13:00</span></li>
                <li className="flex justify-between"><span>Domingos:</span> <span>Cerrado</span></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/5 pt-10 text-center text-primary-foreground/40 text-[10px] tracking-[0.2em] uppercase font-bold">
            <p>&copy; {new Date().getFullYear()} TramaPro - Sastrería de Excelencia</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
