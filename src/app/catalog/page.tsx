
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { 
  Search, 
  Filter, 
  ChevronRight, 
  Tag, 
  Calendar as CalendarIcon,
  Maximize2
} from "lucide-react";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { GarmentCategory } from "@/lib/types";

const categories: GarmentCategory[] = [
  'Vestidos', 'Uniformes', 'Bordados', 'Arreglos', 
  'Ropa infantil', 'Trajes típicos', 'Ropa casual', 
  'Ropa empresarial', 'Otro'
];

export default function CatalogPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");

  const items = [
    { id: '1', title: "Vestido de Gala 'Seda Real'", category: 'Vestidos', img: 'catalog-dress', date: '2024-02-15' },
    { id: '2', title: "Uniforme Estudiantil de Gala", category: 'Uniformes', img: 'catalog-uniform', date: '2024-02-10' },
    { id: '3', title: "Bordado Artesanal Flores", category: 'Bordados', img: 'catalog-embroidery', date: '2024-01-20' },
    { id: '4', title: "Colección Primavera Kids", category: 'Ropa infantil', img: 'catalog-kids', date: '2024-03-01' },
    { id: '5', title: "Traje Típico Región Andina", category: 'Trajes típicos', img: 'catalog-typical', date: '2023-12-15' },
  ];

  const filteredItems = items.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === "all" || item.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-background flex flex-col font-body">
      <Navbar />
      
      <main className="flex-1 container mx-auto px-4 py-12">
        <header className="mb-12 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h1 className="text-5xl font-bold font-headline text-primary mb-2">Nuestro Catálogo</h1>
              <p className="text-muted-foreground">Explora nuestras creaciones y encuentra inspiración para tu próximo pedido.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4 bg-white rounded-2xl shadow-sm border border-border/50">
            <div className="relative col-span-1 md:col-span-2">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input 
                placeholder="Buscar por título..." 
                className="pl-10 h-11 border-none bg-background focus-visible:ring-primary"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            
            <Select onValueChange={setCategoryFilter} defaultValue="all">
              <SelectTrigger className="h-11 border-none bg-background">
                <Filter className="w-4 h-4 mr-2 text-muted-foreground" />
                <SelectValue placeholder="Categoría" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas las categorías</SelectItem>
                {categories.map(cat => (
                  <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select defaultValue="newest">
              <SelectTrigger className="h-11 border-none bg-background">
                <CalendarIcon className="w-4 h-4 mr-2 text-muted-foreground" />
                <SelectValue placeholder="Ordenar por" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Más recientes</SelectItem>
                <SelectItem value="popular">Más solicitados</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredItems.map((item) => {
            const placeholder = PlaceHolderImages.find(p => p.id === item.img);
            return (
              <Card key={item.id} className="group overflow-hidden border-none shadow-xl hover:shadow-2xl transition-all duration-500 rounded-[2rem] bg-white">
                <Link href={`/catalog/${item.id}`}>
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <Image
                      src={placeholder?.imageUrl || ""}
                      alt={item.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-primary/90 backdrop-blur-md text-primary-foreground px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                        {item.category}
                      </span>
                    </div>
                    <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <div className="bg-white p-3 rounded-full text-primary shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform">
                        <Maximize2 className="w-6 h-6" />
                      </div>
                    </div>
                  </div>
                </Link>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold font-headline mb-2 group-hover:text-primary transition-colors">
                    <Link href={`/catalog/${item.id}`}>{item.title}</Link>
                  </h3>
                  <div className="flex items-center gap-2 text-muted-foreground text-xs mb-4">
                    <CalendarIcon className="w-3 h-3" />
                    <span>Publicado el {new Date(item.date).toLocaleDateString()}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <span className="flex items-center gap-1 text-[10px] bg-accent/10 text-primary px-2 py-0.5 rounded-full font-bold">
                      <Tag className="w-3 h-3" />
                      ARTESANÍA PREMIUM
                    </span>
                  </div>
                </CardContent>
                <CardFooter className="px-6 pb-6 pt-0">
                  <Link href={`/catalog/${item.id}`} className="w-full">
                    <Button className="w-full bg-background hover:bg-primary hover:text-white text-primary border-primary/20 variant-outline border rounded-xl font-bold transition-all">
                      Ver Detalles
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            )
          })}
        </div>

        <div className="mt-20 text-center p-12 bg-white rounded-[3rem] shadow-sm border border-dashed border-primary/20 max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold font-headline text-primary mb-4">¿Buscas un diseño específico?</h2>
          <p className="text-muted-foreground mb-8">Nuestros maestros sastres pueden dar vida a cualquier idea, desde uniformes escolares hasta vestidos de gala. Cuéntanos tu proyecto.</p>
          <Link href="/dashboard/client/orders/new">
            <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold px-10 rounded-2xl h-14 shadow-lg shadow-accent/20">
              Iniciar Solicitud Personalizada
              <ChevronRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </main>
    </div>
  );
}
