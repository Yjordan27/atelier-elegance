
"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Package, 
  Clock, 
  MessageCircle, 
  ChevronRight, 
  ChevronLeft,
  Search,
  Plus
} from "lucide-react";
import Link from "next/link";
import { Input } from "@/components/ui/input";

export default function ClientOrdersPage() {
  const activeOrders = [
    { id: '1', number: 'ORD-2024-001', type: 'Vestido de Gala', status: 'En confección', date: '25 Mar 2024' },
    { id: '2', number: 'ORD-2024-002', type: 'Arreglo Saco', status: 'Confirmado', date: '18 Mar 2024' },
    { id: '3', number: 'ORD-2023-098', type: 'Traje Formal', status: 'Entregado', date: '10 Feb 2024' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <header className="mb-10">
          <Link href="/dashboard/client" className="text-muted-foreground hover:text-primary inline-flex items-center gap-2 mb-4 group">
            <ChevronLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            Volver a mi resumen
          </Link>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <div>
              <h1 className="text-4xl font-bold font-headline text-primary">Mis Pedidos</h1>
              <p className="text-muted-foreground">Historial y estado actual de todas tus solicitudes.</p>
            </div>
            <Link href="/dashboard/client/orders/new">
              <Button className="bg-accent text-primary-foreground font-bold rounded-xl h-12 px-6 gap-2 shadow-lg shadow-accent/20">
                <Plus className="w-5 h-5" />
                Nueva Solicitud
              </Button>
            </Link>
          </div>
        </header>

        <div className="bg-white p-6 rounded-[2rem] border shadow-sm mb-10">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input placeholder="Buscar por número de pedido o prenda..." className="pl-10 h-12 rounded-xl border-none bg-background" />
          </div>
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
                        <span className="flex items-center gap-1"><Clock className="w-3 h-3 text-accent" /> Entrega prevista: {order.date}</span>
                        <span className="flex items-center gap-1"><MessageCircle className="w-3 h-3 text-primary" /> 2 mensajes nuevos</span>
                      </div>
                    </div>
                  </div>
                  <Link href={`/dashboard/orders/${order.id}`} className="p-6 bg-background border-l group-hover:bg-primary group-hover:text-white transition-colors flex items-center justify-center">
                    <span className="sr-only">Ver detalles</span>
                    <ChevronRight className="w-6 h-6" />
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
