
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
import { CATALOG_DATA } from "@/lib/catalog-data";
import { useUser } from "@/firebase";

export default function CatalogItemDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const { user } = useUser();

  // Buscar el ítem en la estructura anidada
  let item: any = null;
  for (const cat of CATALOG_DATA) {
    for (const sub of cat.subCategories) {
      const found = sub.items.find(i => i.id === id);
      if (found) {
        item = { ...found, categoryName: cat.name, subCategoryName: sub.name };
        break;
      }
    }
    if (item) break;
  }

  if (!item) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center space-y-4">
        <p className="text-2xl font-bold text-primary">Producto no encontrado</p>
        <Link href="/catalog">
          <Button variant="outline">Volver al catálogo</Button>
        </Link>
      </div>
    );
  }

  const handleReplicate = () => {
    if (!user) {
      router.push(`/login?redirect=/catalog/item/${id}`);
      return;
    }
    router.push(`/dashboard/client/orders/new?replicate=${id}`);
  };

  return (
    <div className="min-h-screen bg-background font-body">
      <Navbar />
      <main className="container mx-auto px-4 py-12">
        <nav className="flex items-center gap-2 text-[10px] font-bold text-muted-foreground mb-8 uppercase tracking-widest">
          <Link href="/catalog" className="hover:text-primary transition-colors">Catálogo</Link>
          <span>/</span>
          <span className="text-primary">{item.title}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div className="relative aspect-[3/4] rounded-[3rem] overflow-hidden shadow-2xl border-4 border-white">
            <Image
              src={item.imageUrl}
              alt={item.title}
              fill
              className="object-cover"
              priority
              data-ai-hint={item.imageHint}
            />
            <div className="absolute top-8 left-8">
              <Badge className="bg-primary/90 text-primary-foreground px-4 py-2 text-xs uppercase tracking-widest border-none font-bold">
                {item.categoryName}
              </Badge>
            </div>
          </div>

          <div className="space-y-10">
            <div className="space-y-4">
              <h1 className="text-5xl font-bold font-headline text-primary leading-tight">{item.title}</h1>
              <div className="flex items-center gap-6 text-muted-foreground font-medium">
                <div className="flex items-center gap-2">
                  <Tag className="w-4 h-4 text-accent" />
                  <span className="text-sm">Ref: {item.id}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Scissors className="w-4 h-4 text-accent" />
                  <span className="text-sm">{item.subCategoryName}</span>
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
