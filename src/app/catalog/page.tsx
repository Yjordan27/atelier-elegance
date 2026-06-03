
"use client";

import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronRight, Scissors, Home } from "lucide-react";
import { CATALOG_DATA } from "@/lib/catalog-data";

export default function CatalogMainPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col font-body">
      <Navbar />
      
      <main className="flex-1 container mx-auto px-4 py-12">
        {/* Breadcrumbs Level 1 */}
        <nav className="flex items-center gap-2 text-sm font-bold text-muted-foreground mb-8 uppercase tracking-widest">
          <Link href="/" className="hover:text-primary flex items-center gap-1 transition-colors">
            <Home className="w-3 h-3" />
            Inicio
          </Link>
          <span>/</span>
          <span className="text-primary">Catálogo Global</span>
        </nav>

        <header className="mb-16 text-center space-y-4 max-w-3xl mx-auto">
          <h1 className="text-6xl font-bold font-headline text-primary">Nuestras Galerías</h1>
          <p className="text-xl text-muted-foreground">
            Explora nuestros catálogos especializados organizados por categorías y colecciones exclusivas.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {CATALOG_DATA.map((category) => (
            <Card key={category.id} className="group overflow-hidden border-none shadow-2xl rounded-[3rem] bg-white hover:shadow-primary/10 transition-all duration-500">
              <div className="relative h-96 overflow-hidden">
                <Image
                  src={category.imageUrl}
                  alt={category.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                  data-ai-hint={category.imageHint}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/40 to-transparent" />
                <div className="absolute bottom-10 left-10 right-10 text-white">
                  <h2 className="text-5xl font-bold font-headline mb-3">{category.name}</h2>
                  <p className="text-white/80 text-lg line-clamp-2 max-w-lg">{category.description}</p>
                </div>
              </div>
              <CardFooter className="p-10 flex justify-between items-center bg-white">
                <div className="flex items-center gap-3 text-primary font-bold">
                  <div className="w-10 h-10 bg-primary/5 rounded-xl flex items-center justify-center">
                    <Scissors className="w-5 h-5" />
                  </div>
                  <span>{category.subCategories.length} Catálogos Internos</span>
                </div>
                <Link href={`/catalog/${category.id}`}>
                  <Button size="lg" className="bg-primary hover:bg-primary/90 text-white font-bold rounded-2xl px-10 h-14 shadow-xl shadow-primary/20">
                    Entrar al Catálogo
                    <ChevronRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>

        <section className="mt-32 p-16 bg-white rounded-[4rem] border border-primary/10 shadow-sm text-center space-y-8 max-w-4xl mx-auto">
          <h3 className="text-3xl font-bold font-headline text-primary">¿Buscas algo totalmente único?</h3>
          <p className="text-muted-foreground text-lg">
            Si no encuentras lo que buscas en nuestros catálogos predefinidos, nuestro equipo puede diseñar una pieza exclusiva desde cero para ti.
          </p>
          <Link href="/dashboard/client/orders/new">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-white font-bold h-16 px-12 rounded-2xl shadow-2xl shadow-accent/20 transition-transform hover:scale-105">
              Iniciar Diseño Personalizado
            </Button>
          </Link>
        </section>
      </main>
    </div>
  );
}
