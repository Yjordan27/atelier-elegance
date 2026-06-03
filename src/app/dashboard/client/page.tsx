
"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Plus, 
  Package, 
  MessageCircle, 
  Clock, 
  Calendar as CalendarIcon, 
  ArrowRight,
  ChevronRight,
  TrendingUp,
  Scissors
} from "lucide-react";
import Link from "next/link";

export default function ClientDashboard() {
  const activeOrders = [
    { id: '1', number: 'ORD-2024-001', type: 'Vestido de Gala', status: 'En confección', date: '25 Mar 2024' },
    { id: '2', number: 'ORD-2024-002', type: 'Arreglo Saco', status: 'Confirmado', date: '18 Mar 2024' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div>
            <h1 className="text-4xl font-bold font-headline text-primary">Hola, Maria 👋</h1>
            <p className="text-muted-foreground">Bienvenido a tu panel de control de TramaPro.</p>
          </div>
          <Link href="/dashboard/client/orders/new">
            <Button className="bg-accent hover:bg-accent/90 text-primary-foreground font-bold rounded-xl h-12 px-6 gap-2">
              <Plus className="w-5 h-5" />
              Nueva Solicitud
            </Button>
          </Link>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {[
            { label: 'Pedidos Activos', value: '2', icon: Package, color: 'text-primary' },
            { label: 'Entregas Próximas', value: '1', icon: CalendarIcon, color: 'text-accent' },
            { label: 'Mensajes Nuevos', value: '3', icon: MessageCircle, color: 'text-blue-500' },
            { label: 'Puntos Fidelidad', value: '450', icon: TrendingUp, color: 'text-green-500' },
          ].map((stat, idx) => (
            <Card key={idx} className="border-none shadow-sm rounded-2xl">
              <CardContent className="p-6 flex items-center justify-between">
                <div className="space-y-1">
                  <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                  <p className="text-3xl font-bold font-headline">{stat.value}</p>
                </div>
                <div className={`p-3 rounded-2xl bg-background border ${stat.color}`}>
                  <stat.icon className="w-6 h-6" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-8">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold font-headline text-primary">Tus Pedidos Recientes</h2>
              <Button variant="link" className="text-primary gap-1">Ver todos <ArrowRight className="w-4 h-4" /></Button>
            </div>
            
            <div className="space-y-4">
              {activeOrders.map((order) => (
                <Card key={order.id} className="border-none shadow-sm hover:shadow-md transition-shadow rounded-2xl overflow-hidden group">
                  <CardContent className="p-0">
                    <div className="flex flex-col sm:flex-row sm:items-center">
                      <div className="p-6 flex-1 flex flex-col sm:flex-row sm:items-center gap-6">
                        <div className="w-14 h-14 bg-background rounded-2xl flex items-center justify-center text-primary border">
                          <Package className="w-7 h-7" />
                        </div>
                        <div className="space-y-1">
                          <div className="flex items-center gap-3">
                            <span className="text-sm font-bold text-muted-foreground font-mono">{order.number}</span>
                            <Badge variant="secondary" className="bg-accent/10 text-primary border-accent/20">
                              {order.status}
                            </Badge>
                          </div>
                          <h3 className="text-xl font-bold font-headline">{order.type}</h3>
                          <div className="flex items-center gap-4 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> Entrega: {order.date}</span>
                            <span className="flex items-center gap-1"><MessageCircle className="w-3 h-3" /> 2 mensajes nuevos</span>
                          </div>
                        </div>
                      </div>
                      <Link href={`/dashboard/orders/${order.id}`} className="p-6 bg-background border-l group-hover:bg-primary group-hover:text-white transition-colors flex items-center justify-center">
                        <ChevronRight className="w-6 h-6" />
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            <h2 className="text-2xl font-bold font-headline text-primary">Notificaciones</h2>
            <Card className="border-none shadow-sm rounded-3xl">
              <CardContent className="p-6 space-y-6">
                {[
                  { title: "¡Pedido Confirmado!", desc: "Tu solicitud ORD-2024-002 ha sido aprobada.", time: "Hace 2 horas" },
                  { title: "Nuevo Mensaje", desc: "El administrador ha respondido a tu consulta.", time: "Hace 5 horas" },
                  { title: "Próxima Entrega", desc: "Recuerda que tu pedido ORD-2024-001 está programado para el viernes.", time: "Ayer" }
                ].map((notif, idx) => (
                  <div key={idx} className="flex gap-4 group cursor-pointer">
                    <div className="mt-1 w-2 h-2 rounded-full bg-accent shrink-0" />
                    <div className="space-y-1">
                      <p className="font-bold text-sm group-hover:text-primary transition-colors">{notif.title}</p>
                      <p className="text-xs text-muted-foreground leading-relaxed">{notif.desc}</p>
                      <p className="text-[10px] text-muted-foreground/60">{notif.time}</p>
                    </div>
                  </div>
                ))}
                <Button variant="outline" className="w-full border-dashed">Ver historial de alertas</Button>
              </CardContent>
            </Card>

            <Card className="bg-primary text-white border-none rounded-3xl overflow-hidden relative">
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <Scissors className="w-32 h-32 rotate-45" />
              </div>
              <CardContent className="p-8 space-y-4 relative z-10">
                <h3 className="text-2xl font-bold font-headline">¿Alguna consulta?</h3>
                <p className="text-white/80 text-sm">Nuestro equipo de soporte está disponible para ayudarte con cualquier detalle de tus diseños.</p>
                <Button className="w-full bg-accent hover:bg-accent/90 text-primary-foreground font-bold rounded-xl">
                  Chatear con Soporte
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
