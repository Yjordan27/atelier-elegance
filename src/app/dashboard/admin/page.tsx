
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
  Plus,
  Package
} from "lucide-react";
import Link from "next/link";

export default function AdminDashboard() {
  const stats = [
    { label: 'Pedidos Hoy', value: '12', icon: ShoppingBag, color: 'text-primary', bg: 'bg-primary/10' },
    { label: 'Nuevos Clientes', value: '24', icon: Users, color: 'text-blue-500', bg: 'bg-blue-50' },
    { label: 'Ingresos Mensuales', value: '$12,450', icon: TrendingUp, color: 'text-green-500', bg: 'bg-green-50' },
    { label: 'Pendientes Revisión', value: '5', icon: AlertCircle, color: 'text-orange-500', bg: 'bg-orange-50' },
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
            <Link href="/dashboard/admin/orders">
              <Button className="bg-primary hover:bg-primary/90 text-white font-bold rounded-xl h-11 px-6 gap-2">
                <Package className="w-4 h-4" />
                Ver Todos los Pedidos
              </Button>
            </Link>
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
            <div className="p-12 bg-white rounded-[3rem] shadow-sm border flex flex-col items-center text-center space-y-6">
              <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center text-accent">
                <Scissors className="w-10 h-10" />
              </div>
              <div>
                <h2 className="text-2xl font-bold font-headline text-primary">Bienvenido al Centro de Control</h2>
                <p className="text-muted-foreground max-w-sm mx-auto">Selecciona un apartado para empezar a gestionar tu taller. Tienes 5 pedidos nuevos esperando revisión.</p>
              </div>
              <div className="grid grid-cols-2 gap-4 w-full max-w-md">
                <Link href="/dashboard/admin/orders" className="p-6 bg-background rounded-2xl border hover:border-primary transition-colors text-center space-y-2">
                  <Package className="w-6 h-6 mx-auto text-primary" />
                  <span className="font-bold block">Pedidos</span>
                </Link>
                <Link href="/dashboard/admin/catalog" className="p-6 bg-background rounded-2xl border hover:border-primary transition-colors text-center space-y-2">
                  <BarChart3 className="w-6 h-6 mx-auto text-primary" />
                  <span className="font-bold block">Catálogo</span>
                </Link>
              </div>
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

                <div className="pt-4 border-t space-y-4">
                  <h4 className="font-bold flex items-center gap-2">
                    <CalendarIcon className="w-4 h-4 text-primary" />
                    Resumen de Hoy
                  </h4>
                  <p className="text-sm text-muted-foreground italic">Optimiza tu agenda con nuestra herramienta de IA para maximizar la eficiencia del taller.</p>
                </div>

                <Button className="w-full bg-accent hover:bg-accent/90 text-primary-foreground font-bold rounded-xl h-12">
                  Optimizar Producción
                  <TrendingUp className="ml-2 w-4 h-4" />
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
