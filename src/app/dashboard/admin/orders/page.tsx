
"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Scissors, 
  MoreVertical, 
  ChevronLeft, 
  Search, 
  Filter,
  ArrowUpDown,
  Calendar
} from "lucide-react";
import Link from "next/link";
import { Input } from "@/components/ui/input";

export default function AdminOrdersPage() {
  const orders = [
    { id: '1', client: 'Carlos Ruiz', type: 'Uniformes Tech', status: 'En confección', priority: 'Urgente', date: '2024-03-20' },
    { id: '2', client: 'Ana Gomez', type: 'Vestido Novia', status: 'Diseño aprobado', priority: 'Normal', date: '2024-03-18' },
    { id: '3', client: 'Felipe J.', type: 'Arreglo Saco', status: 'Entregado', priority: 'Normal', date: '2024-03-15' },
    { id: '4', client: 'Lucía M.', type: 'Bordado Manteles', status: 'Pendiente', priority: 'Muy urgente', date: '2024-03-21' },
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
              <h1 className="text-4xl font-bold font-headline text-primary">Gestión de Pedidos</h1>
              <p className="text-muted-foreground">Administra todas las solicitudes activas de tus clientes.</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="rounded-xl font-bold">Exportar Reporte</Button>
              <Button className="bg-primary text-white rounded-xl font-bold">Nuevo Pedido Manual</Button>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-8">
          <div className="relative md:col-span-2">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input placeholder="Buscar por cliente o tipo de prenda..." className="pl-10 h-12 rounded-xl" />
          </div>
          <Button variant="outline" className="h-12 rounded-xl gap-2 font-bold">
            <Filter className="w-4 h-4" />
            Filtrar
          </Button>
          <Button variant="outline" className="h-12 rounded-xl gap-2 font-bold">
            <ArrowUpDown className="w-4 h-4" />
            Ordenar por Fecha
          </Button>
        </div>

        <div className="space-y-4">
          {orders.map((order) => (
            <Card key={order.id} className="border-none shadow-sm rounded-2xl overflow-hidden group hover:shadow-md transition-all">
              <CardContent className="p-0">
                <div className="flex flex-col md:flex-row items-center">
                  <div className="p-6 flex-1 flex flex-col md:flex-row items-center gap-6">
                    <div className="w-16 h-16 bg-background rounded-2xl flex items-center justify-center border shadow-sm text-primary">
                      <Scissors className="w-8 h-8" />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 flex-1 w-full">
                      <div className="space-y-1">
                        <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Cliente</p>
                        <h3 className="font-bold text-lg">{order.client}</h3>
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Prenda / Servicio</p>
                        <p className="text-sm font-medium">{order.type}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Fecha Recibido</p>
                        <div className="flex items-center gap-2 text-sm">
                          <Calendar className="w-3 h-3 text-accent" />
                          {new Date(order.date).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="px-6 py-6 md:py-0 bg-background/50 md:bg-transparent border-t md:border-t-0 md:border-l flex items-center gap-8 justify-between w-full md:w-auto">
                    <div className="text-center">
                      <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-1">Estado</p>
                      <Badge className={order.status === 'En confección' ? 'bg-accent/20 text-primary border-accent' : 'bg-muted text-muted-foreground border-none'}>
                        {order.status}
                      </Badge>
                    </div>
                    <div className="text-center">
                      <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-1">Prioridad</p>
                      <span className={`text-sm font-bold ${order.priority === 'Urgente' || order.priority === 'Muy urgente' ? 'text-red-500' : 'text-primary'}`}>
                        {order.priority}
                      </span>
                    </div>
                    <Button variant="ghost" size="icon" className="rounded-full">
                      <MoreVertical className="w-5 h-5" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
