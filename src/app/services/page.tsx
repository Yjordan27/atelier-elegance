
"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Palette, 
  CheckCircle2, 
  Star, 
  Clock, 
  Scissors, 
  Shirt, 
  Briefcase, 
  Users 
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function ServicesPage() {
  const services = [
    { 
      title: "Confección a Medida", 
      icon: Palette, 
      desc: "Creamos prendas únicas desde cero, ajustadas perfectamente a tu cuerpo y estilo personal.",
      details: ["Diseño personalizado", "Toma de medidas profesional", "Pruebas de ajuste", "Selección de telas premium"]
    },
    { 
      title: "Uniformes Corporativos", 
      icon: Briefcase, 
      desc: "Soluciones textiles para empresas que buscan proyectar una imagen profesional y cohesiva.",
      details: ["Diseño de marca", "Telas de alta durabilidad", "Tallas variadas", "Logística para empresas"]
    },
    { 
      title: "Bordados de Alta Calidad", 
      icon: Star, 
      desc: "Personalización detallada para uniformes, regalos o prendas de diseño exclusivo.",
      details: ["Digitalización de logos", "Hilos resistentes", "Bordado computarizado", "Parches personalizados"]
    },
    { 
      title: "Arreglos y Ajustes", 
      icon: Scissors, 
      desc: "Transformamos o reparamos tus prendas favoritas para que vuelvan a lucir como nuevas.",
      details: ["Bastas y dobladillos", "Ajuste de cintura", "Cambio de cierres", "Remodelación de estilo"]
    },
    { 
      title: "Ropa Infantil", 
      icon: Users, 
      desc: "Confeccionamos ropa cómoda y resistente para los más pequeños de la casa.",
      details: ["Telas hipoalergénicas", "Costuras suaves", "Diseños coloridos", "Prendas de bautizo y eventos"]
    },
    { 
      title: "Trajes Típicos", 
      icon: Shirt, 
      desc: "Respetamos la tradición y el detalle artesanal en la creación de vestimentas regionales.",
      details: ["Réplicas auténticas", "Acabados a mano", "Materiales tradicionales", "Consultoría histórica"]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-16">
        <header className="text-center max-w-3xl mx-auto mb-20 space-y-6">
          <h1 className="text-5xl md:text-6xl font-bold font-headline text-primary">Nuestros Servicios</h1>
          <p className="text-xl text-muted-foreground">
            Combinamos la maestría de la costura tradicional con tecnología moderna para ofrecerte resultados excepcionales en cada hilo.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {services.map((service, idx) => (
            <Card key={idx} className="border-none shadow-xl hover:shadow-2xl transition-all duration-300 rounded-[2.5rem] overflow-hidden group">
              <CardContent className="p-10 space-y-6">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-500">
                  <service.icon className="w-8 h-8" />
                </div>
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold font-headline">{service.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{service.desc}</p>
                  <ul className="space-y-2 pt-4">
                    {service.details.map((detail, dIdx) => (
                      <li key={dIdx} className="flex items-center gap-2 text-xs font-medium">
                        <CheckCircle2 className="w-4 h-4 text-accent" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="bg-primary text-white rounded-[3rem] p-12 md:p-20 text-center space-y-8 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 opacity-10 -translate-y-1/4 translate-x-1/4">
            <Scissors className="w-64 h-64" />
          </div>
          <h2 className="text-4xl font-bold font-headline relative z-10">¿Tienes un proyecto especial en mente?</h2>
          <p className="text-white/80 max-w-2xl mx-auto text-lg relative z-10">
            Estamos listos para escucharte y dar vida a tus ideas. Ya sea una sola prenda o una producción completa para tu negocio.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
            <Link href="/dashboard/client/orders/new">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-primary-foreground font-bold h-14 px-10 rounded-2xl">
                Empezar una Solicitud
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="bg-white/10 border-white/20 hover:bg-white/20 text-white font-bold h-14 px-10 rounded-2xl">
                Hablar con un Asesor
              </Button>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
