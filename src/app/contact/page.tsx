
"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send,
  MessageSquare,
  Instagram,
  Facebook
} from "lucide-react";
import { toast } from "@/hooks/use-toast";

export default function ContactPage() {
  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Mensaje Enviado",
      description: "Nos pondremos en contacto contigo lo antes posible.",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-16">
        <header className="text-center max-w-2xl mx-auto mb-20 space-y-6">
          <h1 className="text-5xl md:text-6xl font-bold font-headline text-primary">Contáctanos</h1>
          <p className="text-xl text-muted-foreground">
            Estamos aquí para resolver tus dudas y ayudarte a iniciar tu próximo proyecto de costura.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Info Side */}
          <div className="lg:col-span-1 space-y-8">
            <div className="space-y-4">
              <h2 className="text-2xl font-bold font-headline text-primary">Información de Contacto</h2>
              <p className="text-muted-foreground">Utiliza cualquiera de nuestros canales oficiales.</p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-primary shadow-sm border shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold">Llámanos o WhatsApp</h4>
                  <p className="text-muted-foreground text-sm">+1 234 567 890</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-primary shadow-sm border shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold">Correo Electrónico</h4>
                  <p className="text-muted-foreground text-sm">info@tramapro.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-primary shadow-sm border shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold">Nuestro Taller</h4>
                  <p className="text-muted-foreground text-sm">Calle de la Moda #123, Ciudad Textil</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-primary shadow-sm border shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold">Horario de Atención</h4>
                  <p className="text-muted-foreground text-sm">Lun - Vie: 8:00 AM - 6:00 PM</p>
                  <p className="text-muted-foreground text-sm">Sábados: 9:00 AM - 1:00 PM</p>
                </div>
              </div>
            </div>

            <div className="pt-8 space-y-4">
              <h4 className="font-bold">Síguenos en Redes</h4>
              <div className="flex gap-4">
                <Button variant="outline" size="icon" className="rounded-xl border-primary/20 hover:bg-primary hover:text-white transition-all">
                  <Instagram className="w-5 h-5" />
                </Button>
                <Button variant="outline" size="icon" className="rounded-xl border-primary/20 hover:bg-primary hover:text-white transition-all">
                  <Facebook className="w-5 h-5" />
                </Button>
                <Button variant="outline" size="icon" className="rounded-xl border-primary/20 hover:bg-primary hover:text-white transition-all">
                  <MessageSquare className="w-5 h-5" />
                </Button>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <Card className="lg:col-span-2 border-none shadow-2xl rounded-[3rem] overflow-hidden bg-white">
            <CardContent className="p-12">
              <form onSubmit={handleSendMessage} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nombre Completo</Label>
                    <Input id="name" placeholder="Ej. Maria Garcia" className="h-12 rounded-xl" required />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Correo Electrónico</Label>
                    <Input id="email" type="email" placeholder="maria@ejemplo.com" className="h-12 rounded-xl" required />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="subject">Asunto</Label>
                  <Input id="subject" placeholder="¿En qué podemos ayudarte?" className="h-12 rounded-xl" required />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Mensaje</Label>
                  <Textarea id="message" placeholder="Escribe tu consulta detalladamente..." className="min-h-[150px] rounded-xl" required />
                </div>

                <Button type="submit" className="w-full h-14 bg-primary hover:bg-primary/90 text-white font-bold rounded-2xl text-lg gap-2 shadow-xl shadow-primary/20">
                  <Send className="w-5 h-5" />
                  Enviar Mensaje
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
