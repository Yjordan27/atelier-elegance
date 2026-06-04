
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
  Tag, 
  Shirt, 
  Pipette,
  Home,
  CheckCircle2,
  BookMarked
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
      <div className="min-h-screen flex flex-col items-center justify-center space-y-4">
        <p className="text-2xl font-bold text-primary">Este catálogo interno no está disponible.</p>
        <Link href="/catalog"><Button variant="outline">Ir al catálogo principal</Button></Link>
      </div>
    );
  }

  const handleViewDetail = (itemId: string) => {
    router.push(`/catalog/item/${itemId}`);
  };

  const handleReplicate = (e: React.MouseEvent, itemId: string) => {
    e.stopPropagation();
    if (!user) {
      router.push(`/login?redirect=/catalog/${categoryId}/${subCategoryId}`);
      return;
    }
    router.push(`/dashboard/client/orders/new?replicate=${itemId}`);
  };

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
          <Link href={`/catalog/${category?.id}`} className="hover:text-primary transition-colors">
            {category?.name}
          </Link>
          <span>/</span>
          <span className="text-primary">{sub.name}</span>
        </nav>

        <header className="mb-16 space-y-6">
          <div className="flex items-center gap-3">
            <Badge className="bg-primary/10 text-primary border-primary/20 px-4 py-1 rounded-full font-bold uppercase tracking-widest text-[10px]">
              {category?.name}
            </Badge>
            <span className="text-muted-foreground/30">•</span>
            <div className="flex items-center gap-2 text-primary font-bold text-[10px] tracking-widest uppercase">
              <BookMarked className="w-3 h-3" />
              Catálogo Institucional
            </div>
          </div>
          <h1 className="text-6xl font-bold font-headline text-primary leading-tight">{sub.name}</h1>
          <p className="text-xl text-muted-foreground max-w-3xl leading-relaxed">{sub.description}</p>
        </header>

        <Tabs defaultValue="prendas" className="w-full space-y-12">
          <TabsList className="bg-white p-2 rounded-[2rem] shadow-sm border h-16 w-full max-w-md">
            <TabsTrigger value="prendas" className="flex-1 rounded-[1.5rem] font-bold data-[state=active]:bg-primary data-[state=active]:text-white h-full transition-all">
              <Shirt className="w-4 h-4 mr-2" />
              Prendas
            </TabsTrigger>
            <TabsTrigger value="telas" className="flex-1 rounded-[1.5rem] font-bold data-[state=active]:bg-primary data-[state=active]:text-white h-full transition-all">
              <Pipette className="w-4 h-4 mr-2" />
              Telas
            </TabsTrigger>
          </TabsList>

          <TabsContent value="prendas" className="space-y-12 animate-in fade-in duration-500">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {sub.items.map((item) => (
                <Card 
                  key={item.id} 
                  onClick={() => handleViewDetail(item.id)}
                  className="group cursor-pointer overflow-hidden border-none shadow-xl hover:shadow-2xl transition-all duration-500 rounded-[3rem] bg-white"
                >
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <Image
                      src={item.imageUrl}
                      alt={item.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                      data-ai-hint={item.imageHint}
                    />
                    <div className="absolute inset-0 bg-primary/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-8 text-center space-y-4">
                      <Button onClick={(e) => handleReplicate(e, item.id)} className="bg-white text-primary hover:bg-white/90 font-bold rounded-2xl h-14 px-8 shadow-2xl">
                        Solicitar Réplica
                      </Button>
                      <p className="text-white text-[10px] font-bold uppercase tracking-widest">Click para ver detalle</p>
                    </div>
                  </div>
                  <CardContent className="p-10 space-y-4">
                    <h3 className="text-2xl font-bold font-headline group-hover:text-primary transition-colors">{item.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed line-clamp-2">{item.description}</p>
                    <div className="flex items-center gap-4 pt-6 border-t border-primary/5 text-[10px] font-bold text-primary uppercase tracking-widest">
                      <div className="flex items-center gap-1.5">
                        <Tag className="w-3 h-3 text-accent" />
                        Ref: {item.id}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Scissors className="w-3 h-3 text-accent" />
                        Costurería
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="telas" className="space-y-12 animate-in fade-in duration-500">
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
                  <CardContent className="p-8 space-y-4">
                    <h4 className="font-bold text-lg text-primary">{fabric.name}</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">{fabric.description}</p>
                    <div className="flex items-center gap-2 pt-2">
                      <CheckCircle2 className="w-4 h-4 text-accent" />
                      <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Disponibilidad Taller</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            
            <div className="p-16 bg-primary/5 rounded-[4rem] border border-dashed border-primary/20 flex flex-col lg:flex-row items-center gap-12 text-center lg:text-left">
              <div className="w-24 h-24 bg-white rounded-3xl flex items-center justify-center text-primary shadow-sm shrink-0">
                <Info className="w-12 h-12" />
              </div>
              <div className="space-y-4 flex-1">
                <h4 className="text-3xl font-bold font-headline text-primary">Certificación de Materiales</h4>
                <p className="text-muted-foreground text-lg leading-relaxed max-w-2xl">
                  Todas las telas presentadas han sido validadas por su alta durabilidad y solidez de color para el uso intensivo.
                </p>
              </div>
              <Button variant="outline" className="rounded-2xl border-primary/20 text-primary font-bold hover:bg-primary hover:text-white h-14 px-10 text-lg">
                Ficha Técnica
              </Button>
            </div>
          </TabsContent>
        </Tabs>

        <Link href={`/catalog/${category?.id}`} className="inline-flex items-center text-muted-foreground hover:text-primary mt-16 group transition-colors font-bold uppercase tracking-widest text-xs">
          <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Volver a colecciones de {category?.name}
        </Link>
      </main>
    </div>
  );
}
