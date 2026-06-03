
"use client";

import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronLeft, ChevronRight, GraduationCap, ArrowRight } from "lucide-react";
import { CATALOG_DATA } from "@/lib/catalog-data";

export default function CategorySubPage() {
  const params = useParams();
  const categoryId = params.category as string;
  const category = CATALOG_DATA.find(c => c.id === categoryId);

  if (!category) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-2xl font-bold text-primary">Categoría no encontrada.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background font-body">
      <Navbar />
      <main className="container mx-auto px-4 py-16">
        <Link href="/catalog" className="inline-flex items-center text-muted-foreground hover:text-primary mb-12 group transition-colors font-bold">
          <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          Volver al catálogo principal
        </Link>

        <header className="mb-16 space-y-4">
          <h1 className="text-5xl font-bold font-headline text-primary">{category.name}</h1>
          <p className="text-xl text-muted-foreground max-w-2xl">{category.description}</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {category.subCategories.map((sub) => (
            <Card key={sub.id} className="group overflow-hidden border-none shadow-xl rounded-[2.5rem] bg-white hover:shadow-2xl transition-all duration-500">
              <div className="relative aspect-video overflow-hidden">
                <Image
                  src={sub.imageUrl}
                  alt={sub.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  data-ai-hint={sub.imageHint}
                />
              </div>
              <CardContent className="p-8 space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary/5 rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-500">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold font-headline">{sub.name}</h3>
                </div>
                <p className="text-muted-foreground text-sm line-clamp-3">{sub.description}</p>
                <div className="flex items-center justify-between pt-4 border-t">
                  <div className="text-xs font-bold text-primary uppercase tracking-widest">
                    {sub.items.length} Diseños • {sub.fabrics.length} Telas
                  </div>
                  <Link href={`/catalog/${category.id}/${sub.id}`}>
                    <Button variant="ghost" className="text-primary hover:text-accent font-bold group p-0 h-auto">
                      Ver Colección
                      <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
