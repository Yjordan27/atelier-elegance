
"use client";

import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronRight, Scissors } from "lucide-react";
import { CATALOG_DATA } from "@/lib/catalog-data";

export default function CatalogMainPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col font-body">
      <Navbar />
      
      <main className="flex-1 container mx-auto px-4 py-16">
        <header className="mb-16 text-center space-y-4 max-w-3xl mx-auto">
          <h1 className="text-6xl font-bold font-headline text-primary">Nuestro Catálogo</h1>
          <p className="text-xl text-muted-foreground">
            Selecciona una categoría para explorar nuestras colecciones exclusivas y materiales de alta calidad.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {CATALOG_DATA.map((category) => (
            <Card key={category.id} className="group overflow-hidden border-none shadow-2xl rounded-[3rem] bg-white hover:shadow-primary/5 transition-all duration-500">
              <div className="relative h-80 overflow-hidden">
                <Image
                  src={category.imageUrl}
                  alt={category.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                  data-ai-hint={category.imageHint}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-transparent" />
                <div className="absolute bottom-8 left-8 right-8 text-white">
                  <h2 className="text-4xl font-bold font-headline mb-2">{category.name}</h2>
                  <p className="text-white/80 line-clamp-2">{category.description}</p>
                </div>
              </div>
              <CardFooter className="p-8 flex justify-between items-center">
                <div className="flex items-center gap-2 text-primary font-bold">
                  <Scissors className="w-5 h-5" />
                  <span>{category.subCategories.length} Colecciones</span>
                </div>
                <Link href={`/catalog/${category.id}`}>
                  <Button className="bg-primary hover:bg-primary/90 text-white font-bold rounded-2xl px-8 h-12 shadow-lg shadow-primary/20">
                    Explorar
                    <ChevronRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>

        <section className="mt-32 p-12 bg-white rounded-[4rem] border border-primary/10 shadow-sm text-center space-y-8 max-w-4xl mx-auto">
          <h3 className="text-3xl font-bold font-headline text-primary">¿No encuentras lo que buscas?</h3>
          <p className="text-muted-foreground">
            Nuestro equipo de sastres puede crear cualquier diseño personalizado a partir de tus ideas o bocetos.
          </p>
          <Link href="/dashboard/client/orders/new">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-white font-bold h-14 px-10 rounded-2xl shadow-xl shadow-accent/20">
              Iniciar Solicitud Personalizada
            </Button>
          </Link>
        </section>
      </main>
    </div>
  );
}
