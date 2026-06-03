
"use client";

import { useState } from "react";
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
  AlertTriangle,
  Loader2
} from "lucide-react";
import Link from "next/link";
import { toast } from "@/hooks/use-toast";

export default function NewOrderPage() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      toast({
        title: "Solicitud Enviada",
        description: "Tu pedido ha sido registrado con éxito. Un administrador lo revisará pronto.",
      });
    }, 2000);
  };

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
              <p className="text-muted-foreground">Tu pedido ha sido registrado con el número <span className="font-bold text-primary">ORD-2024-042</span>.</p>
            </div>
            <div className="space-y-4">
              <Link href="/dashboard/client">
                <Button className="w-full h-12 rounded-xl font-bold">Ir a mi Panel</Button>
              </Link>
              <Link href="/dashboard/orders/1">
                <Button variant="outline" className="w-full h-12 rounded-xl font-bold">Ver Detalles del Pedido</Button>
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
          <h1 className="text-5xl font-bold font-headline text-primary mb-2">Nueva Solicitud</h1>
          <p className="text-muted-foreground text-lg">Cuéntanos sobre tu proyecto y adjunta referencias para empezar.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="border-none shadow-sm rounded-3xl p-2">
              <CardHeader>
                <CardTitle className="font-headline text-2xl">Detalles de la Prenda</CardTitle>
                <CardDescription>Información básica sobre lo que necesitas.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="type">Tipo de Solicitud</Label>
                  <Select required>
                    <SelectTrigger className="h-12 rounded-xl">
                      <SelectValue placeholder="Selecciona el servicio" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="confeccion">Confección Nueva</SelectItem>
                      <SelectItem value="arreglo">Arreglo / Reparación</SelectItem>
                      <SelectItem value="bordado">Bordado</SelectItem>
                      <SelectItem value="uniforme">Uniforme</SelectItem>
                      <SelectItem value="otro">Otro</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Descripción Detallada</Label>
                  <Textarea 
                    id="description" 
                    placeholder="Describe el diseño, materiales, colores y cualquier detalle específico..." 
                    className="min-h-[150px] rounded-xl"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="measures">Medidas (Opcional)</Label>
                  <Textarea 
                    id="measures" 
                    placeholder="Si ya las conoces, lístalas aquí (Busto, Cintura, Largo, etc.)" 
                    className="rounded-xl h-24"
                  />
                </div>
              </CardContent>
            </Card>

            <div className="space-y-8">
              <Card className="border-none shadow-sm rounded-3xl p-2">
                <CardHeader>
                  <CardTitle className="font-headline text-2xl">Archivos y Referencias</CardTitle>
                  <CardDescription>Sube fotos del diseño o telas.</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="border-2 border-dashed border-muted rounded-[2rem] p-10 flex flex-col items-center justify-center text-center space-y-4 hover:border-accent hover:bg-accent/5 transition-all cursor-pointer group">
                    <div className="w-16 h-16 bg-background rounded-2xl flex items-center justify-center text-muted-foreground group-hover:text-accent group-hover:scale-110 transition-all">
                      <Upload className="w-8 h-8" />
                    </div>
                    <div>
                      <p className="font-bold">Haz clic para subir archivos</p>
                      <p className="text-xs text-muted-foreground">PNG, JPG, PDF o MP4 (Máx. 20MB)</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-none shadow-sm rounded-3xl p-2 bg-primary text-white">
                <CardHeader>
                  <CardTitle className="font-headline text-2xl">Prioridad y Plazo</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <Label className="text-white/80">Nivel de Urgencia</Label>
                    <RadioGroup defaultValue="normal" className="grid grid-cols-1 gap-3">
                      <div className="flex items-center space-x-3 p-3 rounded-xl border border-white/20 bg-white/5 hover:bg-white/10 transition-colors cursor-pointer">
                        <RadioGroupItem value="normal" id="normal" className="border-white" />
                        <Label htmlFor="normal" className="flex-1 cursor-pointer font-bold">Normal (Tiempo estándar)</Label>
                      </div>
                      <div className="flex items-center space-x-3 p-3 rounded-xl border border-white/20 bg-white/5 hover:bg-white/10 transition-colors cursor-pointer">
                        <RadioGroupItem value="urgente" id="urgente" className="border-white" />
                        <Label htmlFor="urgente" className="flex-1 cursor-pointer font-bold text-accent">Urgente (+ Costo extra)</Label>
                      </div>
                    </RadioGroup>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-white/80">Fecha Estimada de Entrega</Label>
                    <div className="relative">
                      <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/50" />
                      <Input type="date" className="pl-10 h-12 rounded-xl bg-white/10 border-white/20 text-white placeholder:text-white/40 focus-visible:ring-accent" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-6 p-8 bg-white rounded-[2.5rem] shadow-sm border">
            <div className="flex-1 space-y-2">
              <div className="flex items-center gap-2 text-primary font-bold">
                <Info className="w-5 h-5 text-accent" />
                Información de Disponibilidad
              </div>
              <p className="text-sm text-muted-foreground">Nuestro calendario inteligente indica que actualmente tenemos <span className="text-accent font-bold">ALTA DISPONIBILIDAD</span> para la fecha seleccionada. Tu pedido podría estar listo antes de lo esperado.</p>
            </div>
            <Button 
              type="submit" 
              disabled={loading}
              className="w-full md:w-auto min-w-[200px] h-14 bg-primary hover:bg-primary/90 text-white font-bold rounded-2xl text-lg shadow-xl shadow-primary/20"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Procesando...
                </>
              ) : (
                "Enviar Solicitud"
              )}
            </Button>
          </div>
        </form>
      </main>
    </div>
  );
}
