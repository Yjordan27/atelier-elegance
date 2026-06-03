
"use client";

import { useState, useEffect, Suspense } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { 
  Upload, 
  CheckCircle2, 
  ChevronLeft,
  Loader2
} from "lucide-react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { toast } from "@/hooks/use-toast";
import { useUser, useFirestore } from "@/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { CATALOG_DATA } from "@/lib/catalog-data";

function NewOrderForm() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { user, loading: authLoading } = useUser();
  const firestore = useFirestore();
  
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [description, setDescription] = useState("");
  const [orderType, setOrderType] = useState("");

  const replicateId = searchParams.get('replicate');

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login?redirect=/dashboard/client/orders/new');
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    if (replicateId) {
      // Buscar en toda la estructura de CATALOG_DATA
      let foundItem = null;
      for (const cat of CATALOG_DATA) {
        for (const sub of cat.subCategories) {
          const item = sub.items.find(i => i.id === replicateId);
          if (item) {
            foundItem = { ...item, subCategoryName: sub.name };
            break;
          }
        }
        if (foundItem) break;
      }

      if (foundItem) {
        setDescription(`SOLICITUD DE RÉPLICA:\nDiseño: ${foundItem.title}\nColección: ${foundItem.subCategoryName}\n\nPor favor, añade tus medidas o ajustes específicos:`);
        setOrderType("uniforme");
      }
    }
  }, [replicateId]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !firestore) return;

    setLoading(true);
    
    const ordersRef = collection(firestore, "orders");
    addDoc(ordersRef, {
      clientId: user.uid,
      clientName: user.displayName || user.email,
      type: orderType,
      description,
      status: "Pendiente",
      urgency: "Normal",
      createdAt: serverTimestamp(),
      replicatedFrom: replicateId || null
    }).then(() => {
      setLoading(false);
      setSuccess(true);
      toast({
        title: "Solicitud Enviada",
        description: "Tu pedido ha sido registrado con éxito.",
      });
    }).catch((err) => {
      setLoading(false);
      toast({
        variant: "destructive",
        title: "Error",
        description: "No se pudo enviar la solicitud.",
      });
    });
  };

  if (authLoading) return <div className="flex items-center justify-center p-20"><Loader2 className="animate-spin text-primary" /></div>;

  if (success) {
    return (
      <Card className="max-w-md w-full border-none shadow-2xl rounded-[2.5rem] p-8 text-center space-y-8 animate-in zoom-in-95">
        <div className="w-24 h-24 bg-accent/20 rounded-full flex items-center justify-center mx-auto text-accent">
          <CheckCircle2 className="w-12 h-12" />
        </div>
        <div className="space-y-2">
          <h1 className="text-3xl font-bold font-headline text-primary">¡Solicitud Enviada!</h1>
          <p className="text-muted-foreground">Tu pedido ha sido registrado correctamente.</p>
        </div>
        <div className="space-y-4">
          <Link href="/dashboard/client">
            <Button className="w-full h-12 rounded-xl font-bold">Ir a mi Panel</Button>
          </Link>
        </div>
      </Card>
    );
  }

  return (
    <>
      <div className="mb-10 w-full">
        <Link href="/dashboard/client" className="inline-flex items-center text-muted-foreground hover:text-primary transition-colors gap-2 mb-4 group">
          <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Volver al panel
        </Link>
        <h1 className="text-5xl font-bold font-headline text-primary mb-2">
          {replicateId ? "Replicar Diseño" : "Nueva Solicitud"}
        </h1>
        <p className="text-muted-foreground text-lg">
          {replicateId ? "Confirma los detalles para la réplica de este diseño de nuestra colección." : "Cuéntanos sobre tu proyecto personalizado."}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-10 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="border-none shadow-sm rounded-[3rem] p-2 bg-white">
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Detalles</CardTitle>
              <CardDescription>Información sobre tu pedido.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="type">Tipo de Solicitud</Label>
                <Select value={orderType} onValueChange={setOrderType} required>
                  <SelectTrigger className="h-12 rounded-xl">
                    <SelectValue placeholder="Selecciona el servicio" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="confeccion">Confección Nueva</SelectItem>
                    <SelectItem value="arreglo">Arreglo / Reparación</SelectItem>
                    <SelectItem value="bordado">Bordado</SelectItem>
                    <SelectItem value="uniforme">Uniforme Escolar</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Descripción y Medidas</Label>
                <Textarea 
                  id="description" 
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Escribe aquí tus medidas o detalles del pedido..." 
                  className="min-h-[200px] rounded-[2rem] p-6 focus:ring-primary"
                  required
                />
              </div>
            </CardContent>
          </Card>

          <div className="space-y-8">
            <Card className="border-none shadow-sm rounded-[3rem] p-2 bg-white">
              <CardHeader>
                <CardTitle className="font-headline text-2xl">Referencias</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="border-2 border-dashed border-muted rounded-[2rem] p-12 flex flex-col items-center justify-center text-center space-y-4 hover:border-primary/40 transition-colors cursor-pointer group">
                  <Upload className="w-10 h-10 text-muted-foreground group-hover:text-primary transition-colors" />
                  <p className="font-bold text-muted-foreground group-hover:text-primary">Subir fotos o bocetos adicionales</p>
                  <p className="text-xs text-muted-foreground">Opcional para diseños personalizados</p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm rounded-[3rem] p-2 bg-primary text-white">
              <CardHeader>
                <CardTitle className="font-headline text-2xl">Prioridad</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <RadioGroup defaultValue="normal" className="grid grid-cols-1 gap-3">
                  <div className="flex items-center space-x-3 p-4 rounded-2xl border border-white/20 bg-white/5 hover:bg-white/10 transition-colors cursor-pointer">
                    <RadioGroupItem value="normal" id="normal" className="border-white" />
                    <Label htmlFor="normal" className="font-bold cursor-pointer flex-1">Normal (8-15 días hábiles)</Label>
                  </div>
                  <div className="flex items-center space-x-3 p-4 rounded-2xl border border-white/20 bg-white/5 hover:bg-white/10 transition-colors cursor-pointer">
                    <RadioGroupItem value="urgente" id="urgente" className="border-white" />
                    <Label htmlFor="urgente" className="font-bold text-accent cursor-pointer flex-1">Urgente (3-5 días hábiles)</Label>
                  </div>
                </RadioGroup>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-6 p-10 bg-white rounded-[3rem] shadow-sm border border-primary/10">
          <div className="flex-1">
            <h4 className="font-bold text-primary mb-1">Pasos siguientes</h4>
            <p className="text-sm text-muted-foreground">Un administrador revisará tu solicitud, validará el diseño/telas y te contactará por el chat interno para la cotización final.</p>
          </div>
          <Button 
            type="submit" 
            disabled={loading}
            className="w-full md:w-auto min-w-[240px] h-14 bg-primary text-white font-bold rounded-2xl text-lg shadow-xl shadow-primary/20 transition-all hover:scale-105"
          >
            {loading ? <Loader2 className="animate-spin" /> : "Enviar Solicitud"}
          </Button>
        </div>
      </form>
    </>
  );
}

export default function NewOrderPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-12 max-w-5xl flex flex-col items-center">
        <Suspense fallback={<div className="flex items-center gap-2 text-primary font-bold"><Loader2 className="animate-spin" /> Preparando formulario...</div>}>
          <NewOrderForm />
        </Suspense>
      </main>
    </div>
  );
}
