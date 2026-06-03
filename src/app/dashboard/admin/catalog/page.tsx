
"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Plus, 
  ChevronLeft, 
  Search, 
  Edit3, 
  Trash2, 
  Eye,
  Star
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Input } from "@/components/ui/input";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function AdminCatalogManagementPage() {
  const items = [
    { id: '1', title: "Vestido de Gala 'Seda Real'", category: 'Vestidos', img: 'catalog-dress', status: 'Publicado' },
    { id: '2', title: "Uniforme Corporativo Tech", category: 'Uniformes', img: 'catalog-uniform', status: 'Publicado' },
    { id: '3', title: "Bordado Artesanal Flores", category: 'Bordados', img: 'catalog-embroidery', status: 'Borrador' },
    { id: '4', title: "Colección Primavera Kids", category: 'Ropa infantil', img: 'catalog-kids', status: 'Publicado' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <header className="mb-10">
          <Link href="/dashboard/admin" className="text-muted-foreground hover:text-primary inline-flex items-center gap-2 mb-4 group">
            <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Volver al resumen
          </Link>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className="text-4xl font-bold font-headline text-primary">Gestión del Catálogo</h1>
              <p className="text-muted-foreground">Añade o edita los diseños que se muestran en la web pública.</p>
            </div>
            <Button className="bg-accent text-primary-foreground font-bold rounded-xl h-12 px-6 gap-2">
              <Plus className="w-5 h-5" />
              Nuevo Item con IA
            </Button>
          </div>
        </header>

        <div className="bg-white p-6 rounded-[2rem] border shadow-sm mb-10">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input placeholder="Buscar por nombre, categoría o etiqueta..." className="pl-10 h-12 rounded-xl border-none bg-background" />
            </div>
            <Button variant="secondary" className="h-12 rounded-xl font-bold">Filtros Avanzados</Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {items.map((item) => {
            const placeholder = PlaceHolderImages.find(p => p.id === item.img);
            return (
              <Card key={item.id} className="border-none shadow-sm rounded-[2rem] overflow-hidden group hover:shadow-lg transition-all">
                <div className="relative aspect-square">
                  <Image
                    src={placeholder?.imageUrl || ""}
                    alt={item.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-4 right-4 flex gap-2">
                    <Button size="icon" variant="secondary" className="rounded-full shadow-lg bg-white/90 backdrop-blur-sm">
                      <Star className="w-4 h-4 text-accent" />
                    </Button>
                  </div>
                </div>
                <CardContent className="p-6 space-y-4">
                  <div>
                    <span className="text-[10px] font-bold text-accent uppercase tracking-widest">{item.category}</span>
                    <h3 className="font-bold text-lg truncate">{item.title}</h3>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t">
                    <div className="flex gap-1">
                      <Button size="icon" variant="ghost" className="rounded-full text-muted-foreground hover:text-primary">
                        <Edit3 className="w-4 h-4" />
                      </Button>
                      <Button size="icon" variant="ghost" className="rounded-full text-muted-foreground hover:text-red-500">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                    <Link href={`/catalog/${item.id}`}>
                      <Button variant="ghost" size="sm" className="gap-2 text-primary font-bold">
                        <Eye className="w-4 h-4" />
                        Vista Previa
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </main>
    </div>
  );
}
