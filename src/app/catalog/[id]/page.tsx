
"use client";

import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  ChevronLeft, 
  MessageSquare, 
  Share2, 
  Info, 
  Calendar, 
  Tag,
  Scissors
} from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useUser } from "@/firebase";

export default function CatalogItemDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const { user } = useUser();

  const items = [
    { id: '1', title: "Vestido de Gala 'Seda Real'", category: 'Vestidos', img: 'catalog-dress', date: '2024-02-15', description: "Un diseño exclusivo confeccionado con la más fina seda. Ideal para eventos nocturnos de alta alcurnia." },
    { id: '2', title: "Uniforme Estudiantil de Gala", category: 'Uniformes', img: 'catalog-uniform', date: '2024-02-10', description: "Elegancia y resistencia para instituciones educativas. Confeccionado con materiales de alta calidad para el diario." },
    { id: '3', title: "Bordado Artesanal Flores", category: 'Bordados', img: 'catalog-embroidery', date: '2024-01-20', description: "Puntadas hechas a mano que cuentan una historia. Personalización total sobre cualquier prenda escolar o de gala." },
    { id: '4', title: "Colección Primavera Kids", category: 'Ropa infantil', img: 'catalog-kids', date: '2024-03-01', description: "Comodidad y color para los más pequeños. Costuras reforzadas para el juego diario y eventos especiales." },
    { id: '5', title: "Traje Típico Región Andina", category: 'Trajes típicos', img: 'catalog-typical', date: '2023-12-15', description: "Respeto por la tradición en cada detalle. Colores vibrantes y acabados auténticos hechos a mano." },
  ];

  const item = items.find(i => i.id === id) || items[0];
  const placeholder = PlaceHolderImages.find(p => p.id === item.img);

  const handleReplicate = () => {
    if (!user) {
      router.push(`/login?redirect=/catalog/${id}`);
      return;
    }
    router.push(`/dashboard/client/orders/new?replicate=${id}`);
  };

  return (
    <div className="min-h-screen bg-background font-body">
      <Navbar />
      <main className="container mx-auto px-4 py-12">
        <Link href="/catalog" className="inline-flex items-center text-muted-foreground hover:text-primary mb-8 group transition-colors">
          <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          Volver al catálogo
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div className="relative aspect-[3/4] rounded-[3rem] overflow-hidden shadow-2xl border-4 border-white">
            <Image
              src={placeholder?.imageUrl || ""}
              alt={item.title}
              fill
              className="object-cover"
              priority
            />
            <div className="absolute top-8 left-8">
              <Badge className="bg-primary/90 text-primary-foreground px-4 py-2 text-xs uppercase tracking-widest border-none font-bold">
                {item.category}
              </Badge>
            </div>
          </div>

          <div className="space-y-10">
            <div className="space-y-4">
              <h1 className="text-5xl font-bold font-headline text-primary leading-tight">{item.title}</h1>
              <div className="flex items-center gap-6 text-muted-foreground font-medium">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-accent" />
                  <span className="text-sm">Diseño de {new Date(item.date).getFullYear()}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Tag className="w-4 h-4 text-accent" />
                  <span className="text-sm">Ref: TP-{item.id}00</span>
                </div>
              </div>
            </div>

            <p className="text-xl text-muted-foreground leading-relaxed italic border-l-4 border-accent pl-8 bg-white/50 py-6 pr-4 rounded-r-2xl">
              "{item.description}"
            </p>

            <div className="grid grid-cols-2 gap-6">
              <div className="p-8 bg-white rounded-3xl border border-border/50 shadow-sm space-y-3 hover:shadow-md transition-shadow">
                <Scissors className="w-7 h-7 text-primary" />
                <h4 className="font-bold text-lg">Maestría Textil</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">Cada puntada es revisada por nuestros sastres con décadas de experiencia.</p>
              </div>
              <div className="p-8 bg-white rounded-3xl border border-border/50 shadow-sm space-y-3 hover:shadow-md transition-shadow">
                <Info className="w-7 h-7 text-primary" />
                <h4 className="font-bold text-lg">Personalizable</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">Adaptamos este diseño a tus medidas exactas y elección de tela.</p>
              </div>
            </div>

            <div className="pt-8 flex flex-col sm:flex-row gap-4">
              <Button 
                onClick={handleReplicate}
                className="flex-1 h-16 bg-accent hover:bg-accent/90 text-accent-foreground font-bold text-lg rounded-2xl shadow-xl shadow-accent/20 transition-all active:scale-95"
              >
                Solicitar este Diseño
              </Button>
              <Button variant="outline" className="h-16 px-8 rounded-2xl border-primary/20 text-primary font-bold hover:bg-primary/5">
                <Share2 className="w-5 h-5 mr-2" />
                Compartir
              </Button>
            </div>

            <div className="p-10 bg-primary/5 rounded-[3rem] border border-primary/10 flex items-start gap-6">
              <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-primary shadow-sm shrink-0">
                <MessageSquare className="w-6 h-6" />
              </div>
              <div className="space-y-3">
                <h4 className="font-bold text-primary text-lg">¿Necesitas asesoría institucional?</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">Si representas a un colegio o empresa, consulta por nuestro catálogo de telas para uniformes escolares y precios por volumen.</p>
                <Link href="/dashboard/client/chat">
                  <Button variant="link" className="p-0 text-accent font-bold h-auto hover:text-accent/80">Consultar al Taller</Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
