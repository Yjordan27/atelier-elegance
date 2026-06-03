
"use client";

import { useState, useEffect } from "react";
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
  Calendar as CalendarIcon, 
  Info, 
  CheckCircle2, 
  ChevronLeft,
  Loader2
} from "lucide-react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { toast } from "@/hooks/use-toast";
import { useUser, useFirestore } from "@/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

export default function NewOrderPage() {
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
      // Mock data for catalog items
      const items = [
        { id: '1', title: "Vestido de Gala 'Seda Real'", category: 'Vestidos' },
        { id: '2', title: "Uniforme Corporativo Tech", category: 'Uniformes' },
        { id: '3', title: "Bordado Artesanal Flores", category: 'Bordados' },
        { id: '4', title: "Colección Primavera Kids", category: 'Ropa infantil' },
        { id: '5', title: "Traje Típico Región Andina", category: 'Trajes típicos' },
      ];
      const item = items.find(i => i.id === replicateId);
      if (item) {
        setDescription(`Réplica del diseño: ${item.title}.\n\nPor favor, indica cualquier ajuste adicional:`);
        setOrderType("confeccion");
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

  if (authLoading) return null;

  if (success) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Navbar />
        <main className="flex-1 container mx-auto px-4 flex items-center justify-center py-12">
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
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-12 max-w-4xl">
        <div className="mb-10">
          <Link href="/dashboard/client" className="inline-flex items-center text-muted-foreground hover:text-primary transition-colors gap-2 mb-4 group">
            <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Volver al panel
          </Link>
          <h1 className="text-5xl font-bold font-headline text-primary mb-2">
            {replicateId ? "Replicar Diseño" : "Nueva Solicitud"}
          </h1>
          <p className="text-muted-foreground text-lg">
            {replicateId ? "Confirma los detalles para la réplica de este diseño." : "Cuéntanos sobre tu proyecto personalizado."}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="border-none shadow-sm rounded-3xl p-2">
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
                      <SelectItem value="uniforme">Uniforme</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Descripción</Label>
                  <Textarea 
                    id="description" 
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe los detalles específicos..." 
                    className="min-h-[150px] rounded-xl"
                    required
                  />
                </div>
              </CardContent>
            </Card>

            <div className="space-y-8">
              <Card className="border-none shadow-sm rounded-3xl p-2">
                <CardHeader>
                  <CardTitle className="font-headline text-2xl">Referencias</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="border-2 border-dashed border-muted rounded-[2rem] p-10 flex flex-col items-center justify-center text-center space-y-4">
                    <Upload className="w-8 h-8 text-muted-foreground" />
                    <p className="font-bold">Subir fotos o bocetos</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-none shadow-sm rounded-3xl p-2 bg-primary text-white">
                <CardHeader>
                  <CardTitle className="font-headline text-2xl">Prioridad</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <RadioGroup defaultValue="normal" className="grid grid-cols-1 gap-3">
                    <div className="flex items-center space-x-3 p-3 rounded-xl border border-white/20 bg-white/5">
                      <RadioGroupItem value="normal" id="normal" className="border-white" />
                      <Label htmlFor="normal" className="font-bold">Normal</Label>
                    </div>
                    <div className="flex items-center space-x-3 p-3 rounded-xl border border-white/20 bg-white/5">
                      <RadioGroupItem value="urgente" id="urgente" className="border-white" />
                      <Label htmlFor="urgente" className="font-bold text-accent">Urgente</Label>
                    </div>
                  </RadioGroup>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-6 p-8 bg-white rounded-[2.5rem] shadow-sm border">
            <div className="flex-1">
              <p className="text-sm text-muted-foreground">Un administrador revisará tu solicitud y se pondrá en contacto contigo por el chat interno.</p>
            </div>
            <Button 
              type="submit" 
              disabled={loading}
              className="w-full md:w-auto min-w-[200px] h-14 bg-primary text-white font-bold rounded-2xl text-lg"
            >
              {loading ? <Loader2 className="animate-spin" /> : "Enviar Solicitud"}
            </Button>
          </div>
        </form>
      </main>
    </div>
  );
}
