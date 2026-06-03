
"use client";

import { Navbar } from "@/components/layout/Navbar";
import Image from "next/image";
import { Scissors, Heart, ShieldCheck, Zap } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function AboutPage() {
  const heroImg = PlaceHolderImages.find(img => img.id === 'hero-bg');

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        {/* Story Section */}
        <section className="container mx-auto px-4 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div className="inline-block px-4 py-2 bg-accent/10 text-primary font-bold rounded-full text-sm uppercase tracking-widest">
                Nuestra Historia
              </div>
              <h1 className="text-5xl md:text-6xl font-bold font-headline text-primary leading-tight">
                Tradición Textil, <br /><span className="text-accent italic">Visión Moderna</span>.
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                TramaPro nació hace más de una década con un propósito simple pero ambicioso: elevar el estándar de la confección a medida a través de la pasión por el detalle y el respeto por el oficio de la sastrería.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Lo que comenzó como un pequeño taller familiar se ha transformado en una plataforma líder que conecta la artesanía tradicional con la eficiencia digital, permitiendo que cada cliente reciba una prenda única, cargada de historia y calidad.
              </p>
              <div className="grid grid-cols-2 gap-8 pt-4">
                <div className="space-y-2">
                  <h4 className="text-4xl font-bold text-primary font-headline">10+</h4>
                  <p className="text-sm text-muted-foreground font-bold">Años de Experiencia</p>
                </div>
                <div className="space-y-2">
                  <h4 className="text-4xl font-bold text-primary font-headline">5k+</h4>
                  <p className="text-sm text-muted-foreground font-bold">Prendas Entregadas</p>
                </div>
              </div>
            </div>
            <div className="relative aspect-square rounded-[4rem] overflow-hidden shadow-2xl">
              <Image 
                src={heroImg?.imageUrl || ""} 
                alt="Nuestro Taller" 
                fill 
                className="object-cover"
              />
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="bg-white py-24">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
              <h2 className="text-4xl font-bold font-headline text-primary">Nuestros Valores</h2>
              <p className="text-muted-foreground">Lo que nos impulsa a dar lo mejor en cada puntada.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
              {[
                { title: "Calidad Impecable", icon: ShieldCheck, desc: "No comprometemos la calidad de nuestros materiales ni de nuestra mano de obra." },
                { title: "Pasión por el Detalle", icon: Heart, desc: "Cada botón, cada costura y cada acabado se revisa con minuciosidad." },
                { title: "Innovación Constante", icon: Zap, desc: "Utilizamos herramientas digitales para mejorar la comunicación y precisión." },
                { title: "Trato Humano", icon: Scissors, desc: "Mantenemos la cercanía con nuestros clientes en cada etapa del proceso." }
              ].map((value, idx) => (
                <div key={idx} className="text-center space-y-4">
                  <div className="w-16 h-16 bg-background rounded-3xl flex items-center justify-center mx-auto text-primary">
                    <value.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold font-headline">{value.title}</h3>
                  <p className="text-muted-foreground text-sm">{value.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Mission/Vision */}
        <section className="py-24 container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="p-12 bg-primary text-white rounded-[3rem] space-y-6">
              <h3 className="text-3xl font-bold font-headline">Nuestra Misión</h3>
              <p className="text-white/80 leading-relaxed">
                Transformar textiles en experiencias memorables, proporcionando soluciones de confección que empoderen a las personas y empresas a través de su imagen, siempre bajo principios de sostenibilidad y excelencia artesanal.
              </p>
            </div>
            <div className="p-12 bg-accent text-primary-foreground rounded-[3rem] space-y-6">
              <h3 className="text-3xl font-bold font-headline">Nuestra Visión</h3>
              <p className="text-primary-foreground/80 leading-relaxed">
                Ser el referente regional en la modernización del sector textil, fusionando la maestría del taller clásico con la agilidad de la era digital, expandiendo nuestro alcance sin perder la esencia personalizada que nos define.
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
