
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
  Phone,
  Scissors,
  Mail
} from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function Home() {
  const heroImg = PlaceHolderImages.find(img => img.id === 'hero-bg');
  const catalogSamples = PlaceHolderImages.filter(img => img.id.startsWith('catalog-')).slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={heroImg?.imageUrl || ""}
            alt={heroImg?.description || "Hero"}
            fill
            className="object-cover brightness-[0.4]"
            priority
            data-ai-hint="tailor sewing"
          />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl space-y-8">
            <h1 className="text-5xl md:text-7xl font-bold text-white font-headline leading-tight">
              Arte en Hilo, <span className="text-accent italic">Calidad en cada Puntada</span>.
            </h1>
            <p className="text-xl text-white/90 font-body max-w-xl">
              Desde uniformes corporativos hasta vestidos de gala personalizados. Llevamos tus ideas del boceto a la realidad con la maestría de la costura tradicional.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link href="/register">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-lg px-8 py-7 h-auto font-bold rounded-xl shadow-lg shadow-primary/20">
                  Solicitar un Pedido
                  <ChevronRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link href="/catalog">
                <Button size="lg" variant="outline" className="bg-white/10 text-white border-white/20 hover:bg-white/20 text-lg px-8 py-7 h-auto font-bold rounded-xl backdrop-blur-md">
                  Ver Catálogo
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services Teaser */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-4">
            <div className="max-w-2xl space-y-4">
              <h2 className="text-4xl font-bold font-headline text-primary">Nuestra Especialidad</h2>
              <p className="text-muted-foreground">Expertos en todo tipo de confección y arreglos textiles con un enfoque artesanal.</p>
            </div>
            <Link href="/services">
              <Button variant="outline" className="rounded-xl font-bold h-12">Ver todos los servicios</Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Confección a Medida", icon: Palette, desc: "Vestidos, trajes y prendas únicas diseñadas exclusivamente para ti." },
              { title: "Uniformes", icon: CheckCircle2, desc: "Diseño y fabricación de uniformes empresariales y escolares de alta durabilidad." },
              { title: "Bordados Personalizados", icon: Star, desc: "Logotipos, nombres y diseños artísticos con hilos de la mejor calidad." },
              { title: "Arreglos y Ajustes", icon: Clock, desc: "Recupera tus prendas favoritas con ajustes profesionales y precisos." }
            ].map((service, idx) => (
              <Card key={idx} className="border-none shadow-xl shadow-gray-100 hover:translate-y-[-5px] transition-all duration-300">
                <CardContent className="pt-8 text-center space-y-4">
                  <div className="w-16 h-16 bg-background rounded-2xl flex items-center justify-center mx-auto text-primary">
                    <service.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold font-headline">{service.title}</h3>
                  <p className="text-muted-foreground text-sm">{service.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Highlighted Catalog */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
            <div className="space-y-4">
              <h2 className="text-4xl font-bold font-headline text-primary">Trabajos Recientes</h2>
              <p className="text-muted-foreground max-w-md">Una muestra de nuestra dedicación y maestría en cada encargo.</p>
            </div>
            <Link href="/catalog">
              <Button variant="link" className="text-primary font-bold text-lg group">
                Explorar catálogo completo
                <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {catalogSamples.map((item, idx) => (
              <div key={idx} className="group relative rounded-2xl overflow-hidden aspect-[4/5] shadow-2xl">
                <Image
                  src={item.imageUrl}
                  alt={item.description}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8 text-white">
                  <h4 className="text-xl font-bold font-headline mb-2">{item.description}</h4>
                  <div className="flex gap-2">
                    <span className="text-xs bg-accent/20 border border-accent/30 rounded-full px-3 py-1">Personalizado</span>
                    <span className="text-xs bg-white/20 rounded-full px-3 py-1">2024</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold font-headline text-center text-primary mb-16">Lo que dicen nuestros clientes</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: "Maria Garcia", text: "El vestido para la boda de mi hija quedó impecable. La atención al detalle en los acabados es asombrosa.", img: PlaceHolderImages.find(i => i.id === 'testimonial-1')?.imageUrl },
              { name: "Roberto Soto", text: "Mandamos a hacer los uniformes de la empresa y la calidad de la tela y el bordado superó nuestras expectativas.", img: "https://picsum.photos/seed/user2/100/100" },
              { name: "Lucia Mendez", text: "Excelente servicio para arreglos. Mi abrigo favorito quedó como nuevo y ajustado perfectamente.", img: "https://picsum.photos/seed/user3/100/100" }
            ].map((t, idx) => (
              <Card key={idx} className="border-none bg-background/50 rounded-3xl p-4">
                <CardContent className="pt-8 space-y-6">
                  <div className="flex gap-1 text-accent">
                    {[1,2,3,4,5].map(s => <Star key={s} className="w-4 h-4 fill-current" />)}
                  </div>
                  <p className="italic text-lg text-primary/80">&quot;{t.text}&quot;</p>
                  <div className="flex items-center gap-4">
                    <Image src={t.img || ""} alt={t.name} width={48} height={48} className="rounded-full object-cover" />
                    <div>
                      <p className="font-bold font-headline">{t.name}</p>
                      <p className="text-xs text-muted-foreground">Cliente Verificado</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* WhatsApp Button */}
      <a
        href="https://wa.me/yourphonenumber"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center animate-bounce"
      >
        <Phone className="w-8 h-8" />
        <span className="sr-only">Contactar por WhatsApp</span>
      </a>

      {/* Footer */}
      <footer id="contact" className="bg-primary text-white pt-24 pb-12 mt-auto">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <Scissors className="w-8 h-8 text-accent" />
                <span className="font-headline text-3xl font-bold">TramaPro</span>
              </div>
              <p className="text-white/70 text-sm">Especialistas en alta costura, uniformes y arreglos. Transformamos textiles en experiencias memorables.</p>
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent transition-colors cursor-pointer">
                  <span className="font-bold">fb</span>
                </div>
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent transition-colors cursor-pointer">
                  <span className="font-bold">ig</span>
                </div>
              </div>
            </div>
            
            <div className="space-y-6">
              <h4 className="text-xl font-bold font-headline">Enlaces</h4>
              <ul className="space-y-3 text-white/70">
                <li><Link href="/catalog" className="hover:text-accent transition-colors">Catálogo Público</Link></li>
                <li><Link href="/services" className="hover:text-accent transition-colors">Nuestros Servicios</Link></li>
                <li><Link href="/about" className="hover:text-accent transition-colors">Sobre Nosotros</Link></li>
                <li><Link href="/contact" className="hover:text-accent transition-colors">Contacto</Link></li>
              </ul>
            </div>
            
            <div className="space-y-6">
              <h4 className="text-xl font-bold font-headline">Contacto</h4>
              <ul className="space-y-3 text-white/70">
                <li className="flex gap-3">
                  <Phone className="w-5 h-5 text-accent" />
                  <span>+1 234 567 890</span>
                </li>
                <li className="flex gap-3">
                  <Mail className="w-5 h-5 text-accent" />
                  <span>info@tramapro.com</span>
                </li>
                <li>Calle de la Moda #123, Ciudad Textil</li>
              </ul>
            </div>

            <div className="space-y-6">
              <h4 className="text-xl font-bold font-headline">Horario</h4>
              <ul className="space-y-3 text-white/70">
                <li>Lun - Vie: 8:00 AM - 6:00 PM</li>
                <li>Sábados: 9:00 AM - 1:00 PM</li>
                <li>Domingos: Cerrado</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/10 pt-8 text-center text-white/50 text-sm">
            <p>&copy; {new Date().getFullYear()} TramaPro. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
