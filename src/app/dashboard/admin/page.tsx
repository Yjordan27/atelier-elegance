
"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Users, 
  ShoppingBag, 
  Clock, 
  Calendar as CalendarIcon, 
  TrendingUp, 
  AlertCircle,
  Scissors,
  BarChart3,
  Layers,
  ChevronRight,
  MoreVertical,
  Plus
} from "lucide-react";
import Link from "next/link";

export default function AdminDashboard() {
  const stats = [
    { label: 'Pedidos Hoy', value: '12', icon: ShoppingBag, color: 'text-primary', bg: 'bg-primary/10' },
    { label: 'Nuevos Clientes', value: '24', icon: Users, color: 'text-blue-500', bg: 'bg-blue-50' },
    { label: 'Ingresos Mensuales', value: '$12,450', icon: TrendingUp, color: 'text-green-500', bg: 'bg-green-50' },
    { label: 'Pendientes Revisión', value: '5', icon: AlertCircle, color: 'text-orange-500', bg: 'bg-orange-50' },
  ];

  const recentOrders = [
    { id: '1', client: 'Carlos Ruiz', type: 'Uniformes Tech', status: 'En confección', priority: 'Urgente' },
    { id: '2', client: 'Ana Gomez', type: 'Vestido Novia', status: 'Diseño aprobado', priority: 'Normal' },
    { id: '3', client: 'Felipe J.', type: 'Arreglo Saco', status: 'Entregado', priority: 'Normal' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div>
            <h1 className="text-4xl font-bold font-headline text-primary">Admin Dashboard</h1>
            <p className="text-muted-foreground">Monitoreo y gestión global de TramaPro.</p>
          </div>
          <div className="flex gap-3">
            <Link href="/dashboard/admin/catalog">
              <Button variant="outline" className="rounded-xl h-11 px-6 font-bold">Gestionar Catálogo</Button>
            </Link>
            <Button className="bg-primary hover:bg-primary/90 text-white font-bold rounded-xl h-11 px-6 gap-2">
              <Plus className="w-4 h-4" />
              Nuevo Pedido Admin
            </Button>
          </div>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {stats.map((stat, idx) => (
            <Card key={idx} className="border-none shadow-sm rounded-3xl group hover:shadow-md transition-shadow">
              <CardContent className="p-6 flex items-center justify-between">
                <div className="space-y-1">
                  <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                  <p className="text-3xl font-bold font-headline">{stat.value}</p>
                </div>
                <div className={`p-4 rounded-2xl ${stat.bg} ${stat.color} group-hover:scale-110 transition-transform`}>
                  <stat.icon className="w-7 h-7" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-8">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold font-headline text-primary">Gestión de Pedidos</h2>
              <div className="flex gap-2">
                <Button size="sm" variant="secondary" className="rounded-full text-xs">Todos</Button>
                <Button size="sm" variant="ghost" className="rounded-full text-xs">Pendientes</Button>
                <Button size="sm" variant="ghost" className="rounded-full text-xs">Urgentes</Button>
              </div>
            </div>

            <div className="space-y-4">
              {recentOrders.map((order) => (
                <Card key={order.id} className="border-none shadow-sm rounded-2xl overflow-hidden group hover:bg-muted/30 transition-colors">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-6">
                        <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center border shadow-sm text-primary">
                          <Scissors className="w-6 h-6" />
                        </div>
                        <div className="space-y-1">
                          <h3 className="font-bold text-lg">{order.client}</h3>
                          <p className="text-sm text-muted-foreground">{order.type}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-8">
                        <div className="hidden sm:block text-right">
                          <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-1">Estado</p>
                          <Badge className={order.status === 'En confección' ? 'bg-accent/20 text-primary border-accent' : 'bg-muted text-muted-foreground'}>
                            {order.status}
                          </Badge>
                        </div>
                        <div className="hidden sm:block text-right">
                          <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-1">Prioridad</p>
                          <span className={`text-sm font-bold ${order.priority === 'Urgente' ? 'text-red-500' : 'text-primary'}`}>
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
              <Button variant="outline" className="w-full h-12 rounded-2xl border-dashed">Cargar más pedidos</Button>
            </div>
          </div>

          <div className="space-y-8">
            <h2 className="text-2xl font-bold font-headline text-primary">Capacidad de Producción</h2>
            <Card className="border-none shadow-sm rounded-[2rem]">
              <CardContent className="p-8 space-y-8">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 font-bold text-sm">
                      <Layers className="w-4 h-4 text-accent" />
                      Carga de Trabajo
                    </div>
                    <span className="text-sm font-bold">75%</span>
                  </div>
                  <Progress value={75} className="h-2" />
                  <p className="text-xs text-muted-foreground">15 de 20 espacios diarios ocupados.</p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 font-bold text-sm">
                      <Clock className="w-4 h-4 text-accent" />
                      Pedidos Urgentes
                    </div>
                    <span className="text-sm font-bold">90%</span>
                  </div>
                  <Progress value={90} className="h-2 bg-red-100" />
                  <p className="text-xs text-muted-foreground">Solo 1 espacio disponible para hoy.</p>
                </div>

                <div className="pt-4 border-t space-y-4">
                  <h4 className="font-bold flex items-center gap-2">
                    <CalendarIcon className="w-4 h-4 text-primary" />
                    Agenda de Hoy
                  </h4>
                  <div className="space-y-3">
                    {[
                      { time: '09:00 AM', task: 'Entrega Uniformes Tech' },
                      { time: '02:00 PM', task: 'Prueba Vestido Novia' },
                      { time: '04:30 PM', task: 'Reunión de Diseño Colección Kids' }
                    ].map((item, idx) => (
                      <div key={idx} className="flex gap-4 p-3 bg-background rounded-xl text-sm border">
                        <span className="font-bold text-accent whitespace-nowrap">{item.time}</span>
                        <span className="text-muted-foreground truncate">{item.task}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Button className="w-full bg-accent hover:bg-accent/90 text-primary-foreground font-bold rounded-xl h-12">
                  Optimizar con IA
                  <TrendingUp className="ml-2 w-4 h-4" />
                </Button>
              </CardContent>
            </Card>

            <Card className="border-none bg-gradient-to-br from-primary to-primary/80 text-white rounded-[2rem] p-4 shadow-xl shadow-primary/20">
              <CardHeader>
                <CardTitle className="font-headline text-xl">Análisis Rápido</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-white/10 rounded-2xl flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-white/20 rounded-lg">
                      <BarChart3 className="w-5 h-5 text-accent" />
                    </div>
                    <span className="text-sm font-medium">Crecimiento Mensual</span>
                  </div>
                  <span className="text-lg font-bold">+12%</span>
                </div>
                <p className="text-xs text-white/70 leading-relaxed italic">
                  &quot;La categoría de Uniformes Corporativos ha tenido la mayor demanda este mes.&quot;
                </p>
                <Button variant="link" className="text-accent p-0 font-bold group">
                  Ver reporte completo <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
