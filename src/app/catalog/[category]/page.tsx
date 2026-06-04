
"use client";

import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  ChevronLeft, 
  ArrowRight, 
  Home, 
  BookOpen,
  Library
} from "lucide-react";
import { CATALOG_DATA } from "@/lib/catalog-data";

export default function CategorySubPage() {
  const params = useParams();
  const categoryId = params.category as string;
  const category = CATALOG_DATA.find(c => c.id === categoryId);

  if (!category) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center space-y-4">
        <p className="text-2xl font-bold text-primary">Categoría no encontrada.</p>
        <Link href="/catalog"><Button variant="outline">Volver al catálogo global</Button></Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background font-body">
      <Navbar />
      <main className="container mx-auto px-4 py-12">
        <nav className="flex items-center gap-2 text-[10px] font-bold text-muted-foreground mb-8 uppercase tracking-widest overflow-x-auto whitespace-nowrap">
          <Link href="/" className="hover:text-primary flex items-center gap-1 transition-colors">
            <Home className="w-3 h-3" />
            Inicio
          </Link>
          <span>/</span>
          <Link href="/catalog" className="hover:text-primary transition-colors">
            Catálogo Global
          </Link>
          <span>/</span>
          <span className="text-primary">{category.name}</span>
        </nav>

        <header className="mb-16 space-y-6">
          <div className="inline-flex items-center gap-3 px-5 py-2 bg-primary/5 text-primary rounded-2xl border border-primary/10">
            <Library className="w-5 h-5" />
            <span className="font-bold text-sm tracking-widest uppercase">Bibliotecas de {category.name}</span>
          </div>
          <h1 className="text-6xl font-bold font-headline text-primary leading-tight">{category.name}</h1>
          <p className="text-xl text-muted-foreground max-w-3xl leading-relaxed">{category.description}</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {category.subCategories.map((sub) => (
            <Card key={sub.id} className="group overflow-hidden border-none shadow-xl rounded-[3rem] bg-white hover:shadow-2xl transition-all duration-500">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={sub.imageUrl}
                  alt={sub.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  data-ai-hint={sub.imageHint}
                />
                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <CardContent className="p-10 space-y-8">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-primary/5 rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-500">
                      <BookOpen className="w-6 h-6" />
                    </div>
                    <h3 className="text-3xl font-bold font-headline">{sub.name}</h3>
                  </div>
                  <p className="text-muted-foreground leading-relaxed line-clamp-3">{sub.description}</p>
                </div>
                
                <div className="flex items-center justify-between pt-6 border-t border-primary/5">
                  <div className="space-y-1">
                    <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em]">Archivos del Catálogo</div>
                    <div className="text-sm font-bold text-primary">
                      {sub.items.length} Diseños • {sub.fabrics.length} Telas
                    </div>
                  </div>
                  <Link href={`/catalog/${category.id}/${sub.id}`}>
                    <Button size="icon" className="rounded-2xl h-12 w-12 bg-primary hover:bg-accent transition-all group-hover:translate-x-1">
                      <ArrowRight className="w-6 h-6" />
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Link href="/catalog" className="inline-flex items-center text-muted-foreground hover:text-primary mt-16 group transition-colors font-bold uppercase tracking-widest text-xs">
          <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Volver a catálogos principales
        </Link>
      </main>
    </div>
  );
}
