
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
  Users,
  ScrollText,
  Pipette
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";

export default function ServicesPage() {
  const services = [
    { 
      title: "Confección a Medida", 
      icon: Palette, 
      desc: "Creamos prendas únicas desde cero, ajustadas perfectamente a tu cuerpo y estilo personal.",
      details: ["Diseño personalizado", "Toma de medidas profesional", "Pruebas de ajuste", "Selección de telas premium"]
    },
    { 
      title: "Uniformes Estudiantiles", 
      icon: Users, 
      desc: "Confección de uniformes escolares de alta resistencia y elegancia para instituciones educativas.",
      details: ["Telas de uso rudo", "Acabados reforzados", "Diseños institucionales", "Tallas para todas las edades"]
    },
    { 
      title: "Bordados de Alta Gama", 
      icon: Star, 
      desc: "Personalización detallada para escudos escolares, logos o prendas de diseño exclusivo.",
      details: ["Digitalización de escudos", "Hilos resistentes al lavado", "Bordado computarizado", "Acabados impecables"]
    },
    { 
      title: "Arreglos y Ajustes", 
      icon: Scissors, 
      desc: "Transformamos o reparamos tus prendas favoritas para que vuelvan a lucir como nuevas.",
      details: ["Bastas y dobladillos", "Ajuste de cintura", "Cambio de cierres", "Remodelación de estilo"]
    },
    { 
      title: "Ropa Infantil", 
      icon: Shirt, 
      desc: "Confeccionamos ropa cómoda y resistente para los más pequeños, ideal para el diario o eventos.",
      details: ["Telas hipoalergénicas", "Costuras suaves", "Diseños coloridos", "Prendas de bautizo"]
    },
    { 
      title: "Trajes Típicos", 
      icon: ScrollText, 
      desc: "Respetamos la tradición y el detalle artesanal en la creación de vestimentas regionales.",
      details: ["Réplicas auténticas", "Acabados a mano", "Materiales tradicionales", "Consultoría histórica"]
    }
  ];

  const fabrics = [
    { name: "Casimir Escocés", color: "Cualquier diseño", desc: "Ideal para faldas y pantalones de diario.", icon: Pipette },
    { name: "Piqué Algodón", color: "Blanco, Azul, Verde", desc: "Perfecto para polos escolares transpirables.", icon: Pipette },
    { name: "Gabardina Premium", color: "Azul Marino, Café, Gris", desc: "Resistente para chaquetas y uniformes de gala.", icon: Pipette },
    { name: "Lino Artesanal", color: "Natural, Blanco", desc: "Fresco para camisas y eventos de verano.", icon: Pipette },
  ];

  return (
    <div className="min-h-screen bg-background font-body">
      <Navbar />
      <main className="container mx-auto px-4 py-16">
        <header className="text-center max-w-3xl mx-auto mb-20 space-y-6">
          <h1 className="text-5xl md:text-6xl font-bold font-headline text-primary">Nuestros Servicios</h1>
          <p className="text-xl text-muted-foreground">
            En TramaPro, la costura es un arte. Fusionamos la maestría tradicional con los mejores materiales para resultados excepcionales.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-32">
          {services.map((service, idx) => (
            <Card key={idx} className="border-none shadow-xl hover:shadow-2xl transition-all duration-300 rounded-[2.5rem] overflow-hidden group bg-white">
              <CardContent className="p-10 space-y-6">
                <div className="w-16 h-16 bg-primary/5 rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-500">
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

        {/* Fabric Section */}
        <section className="mb-32">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl font-bold font-headline text-primary">Telas y Materiales Disponibles</h2>
            <p className="text-muted-foreground">Seleccionamos cuidadosamente cada fibra para garantizar durabilidad y confort en los uniformes.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {fabrics.map((fabric, idx) => (
              <Card key={idx} className="border-none shadow-md rounded-[2rem] bg-white overflow-hidden group">
                <CardContent className="p-8 space-y-4">
                  <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center text-accent group-hover:scale-110 transition-transform">
                    <fabric.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg">{fabric.name}</h4>
                    <p className="text-xs text-primary font-bold mb-2">Colores: {fabric.color}</p>
                    <p className="text-sm text-muted-foreground">{fabric.desc}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <div className="bg-primary text-primary-foreground rounded-[3rem] p-12 md:p-20 text-center space-y-8 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 opacity-10 -translate-y-1/4 translate-x-1/4">
            <Scissors className="w-64 h-64 text-white" />
          </div>
          <h2 className="text-4xl font-bold font-headline relative z-10">¿Buscas un diseño para tu institución?</h2>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto text-lg relative z-10">
            Realizamos producciones a medida para colegios y academias, respetando los estándares de calidad más exigentes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
            <Link href="/dashboard/client/orders/new">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold h-14 px-10 rounded-2xl shadow-xl shadow-accent/20">
                Empezar una Solicitud
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="bg-white/10 border-white/20 hover:bg-white/20 text-white font-bold h-14 px-10 rounded-2xl">
                Ver Muestrario Completo
              </Button>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
