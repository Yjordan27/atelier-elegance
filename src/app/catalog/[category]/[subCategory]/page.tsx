
"use client";

import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  ChevronLeft, 
  Scissors, 
  Info, 
  Calendar, 
  Tag, 
  Shirt, 
  Pipette,
  Maximize2
} from "lucide-react";
import { CATALOG_DATA } from "@/lib/catalog-data";
import { useUser } from "@/firebase";

export default function SubCategoryDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { user } = useUser();

  const categoryId = params.category as string;
  const subCategoryId = params.subCategory as string;

  const category = CATALOG_DATA.find(c => c.id === categoryId);
  const sub = category?.subCategories.find(s => s.id === subCategoryId);

  if (!sub) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-2xl font-bold text-primary">Colección no encontrada.</p>
      </div>
    );
  }

  const handleReplicate = (itemId: string) => {
    if (!user) {
      router.push(`/login?redirect=/catalog/${categoryId}/${subCategoryId}`);
      return;
    }
    router.push(`/dashboard/client/orders/new?replicate=${itemId}`);
  };

  return (
    <div className="min-h-screen bg-background font-body">
      <Navbar />
      <main className="container mx-auto px-4 py-16">
        <Link href={`/catalog/${categoryId}`} className="inline-flex items-center text-muted-foreground hover:text-primary mb-12 group transition-colors font-bold">
          <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          Volver a {category?.name}
        </Link>

        <header className="mb-16 space-y-6">
          <div className="flex items-center gap-4">
            <Badge className="bg-accent text-white px-4 py-1 rounded-full font-bold uppercase tracking-widest">
              {category?.name}
            </Badge>
            <span className="text-muted-foreground font-bold">/</span>
            <span className="text-primary font-bold">{sub.name}</span>
          </div>
          <h1 className="text-6xl font-bold font-headline text-primary leading-tight">{sub.name}</h1>
          <p className="text-xl text-muted-foreground max-w-3xl leading-relaxed">{sub.description}</p>
        </header>

        <Tabs defaultValue="uniformes" className="w-full space-y-12">
          <TabsList className="bg-white p-2 rounded-2xl shadow-sm border h-16 w-full max-w-md">
            <TabsTrigger value="uniformes" className="flex-1 rounded-xl font-bold data-[state=active]:bg-primary data-[state=active]:text-white h-full">
              <Shirt className="w-4 h-4 mr-2" />
              Prendas
            </TabsTrigger>
            <TabsTrigger value="telas" className="flex-1 rounded-xl font-bold data-[state=active]:bg-primary data-[state=active]:text-white h-full">
              <Pipette className="w-4 h-4 mr-2" />
              Telas
            </TabsTrigger>
          </TabsList>

          <TabsContent value="uniformes" className="space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {sub.items.map((item) => (
                <Card key={item.id} className="group overflow-hidden border-none shadow-xl hover:shadow-2xl transition-all duration-500 rounded-[3rem] bg-white">
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <Image
                      src={item.imageUrl}
                      alt={item.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                      data-ai-hint={item.imageHint}
                    />
                    <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <Button onClick={() => handleReplicate(item.id)} className="bg-white text-primary hover:bg-white/90 font-bold rounded-2xl h-12 px-6 shadow-xl">
                        Solicitar Réplica
                      </Button>
                    </div>
                  </div>
                  <CardContent className="p-8 space-y-4">
                    <h3 className="text-2xl font-bold font-headline group-hover:text-primary transition-colors">{item.title}</h3>
                    <p className="text-muted-foreground text-sm line-clamp-2">{item.description}</p>
                    <div className="flex items-center gap-4 pt-4 border-t text-xs font-bold text-primary uppercase tracking-widest">
                      <div className="flex items-center gap-1">
                        <Tag className="w-3 h-3" />
                        Ref: TP-{item.id}
                      </div>
                      <div className="flex items-center gap-1">
                        <Scissors className="w-3 h-3" />
                        Alta Costura
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="telas" className="space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {sub.fabrics.map((fabric) => (
                <Card key={fabric.id} className="border-none shadow-md rounded-[2.5rem] bg-white overflow-hidden group hover:shadow-xl transition-all">
                  <div className="relative aspect-square overflow-hidden">
                    <Image
                      src={fabric.imageUrl}
                      alt={fabric.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                      data-ai-hint={fabric.imageHint}
                    />
                  </div>
                  <CardContent className="p-8 space-y-3">
                    <h4 className="font-bold text-lg text-primary">{fabric.name}</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">{fabric.description}</p>
                    <div className="flex items-center gap-2 pt-2">
                      <div className="w-4 h-4 rounded-full bg-primary/20" />
                      <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Disponible en Taller</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            
            <div className="p-12 bg-primary/5 rounded-[4rem] border border-dashed border-primary/20 flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
              <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center text-primary shadow-sm shrink-0">
                <Info className="w-10 h-10" />
              </div>
              <div className="space-y-2 flex-1">
                <h4 className="text-2xl font-bold font-headline text-primary">Garantía de Materiales</h4>
                <p className="text-muted-foreground leading-relaxed">
                  Todas nuestras telas escolares están certificadas por su durabilidad, resistencia al pilling y estabilidad de color. Son seleccionadas específicamente para aguantar el ritmo del año escolar.
                </p>
              </div>
              <Button variant="outline" className="rounded-2xl border-primary/20 text-primary font-bold hover:bg-primary hover:text-white h-12 px-8">
                Ver Ficha Técnica
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
