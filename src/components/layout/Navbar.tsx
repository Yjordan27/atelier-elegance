
"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Scissors, UserCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="p-2 bg-primary rounded-lg group-hover:bg-accent transition-colors">
            <Scissors className="w-6 h-6 text-primary-foreground" />
          </div>
          <span className="font-headline text-2xl font-bold tracking-tight text-primary">TramaPro</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/catalog" className="text-sm font-medium hover:text-primary transition-colors">Catálogo</Link>
          <Link href="/#services" className="text-sm font-medium hover:text-primary transition-colors">Servicios</Link>
          <Link href="/#about" className="text-sm font-medium hover:text-primary transition-colors">Sobre Nosotros</Link>
          <Link href="/#contact" className="text-sm font-medium hover:text-primary transition-colors">Contacto</Link>
          
          <div className="flex items-center gap-4 border-l pl-8">
            <Link href="/login">
              <Button variant="ghost" size="sm" className="gap-2">
                <UserCircle className="w-4 h-4" />
                Iniciar Sesión
              </Button>
            </Link>
            <Link href="/register">
              <Button size="sm" className="bg-primary hover:bg-primary/90">Registro</Button>
            </Link>
          </div>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-16 left-0 w-full bg-background border-b p-4 space-y-4 shadow-xl animate-in slide-in-from-top-2">
          <Link href="/catalog" className="block text-lg font-medium py-2" onClick={() => setIsOpen(false)}>Catálogo</Link>
          <Link href="/#services" className="block text-lg font-medium py-2" onClick={() => setIsOpen(false)}>Servicios</Link>
          <Link href="/#about" className="block text-lg font-medium py-2" onClick={() => setIsOpen(false)}>Sobre Nosotros</Link>
          <Link href="/#contact" className="block text-lg font-medium py-2" onClick={() => setIsOpen(false)}>Contacto</Link>
          <div className="pt-4 flex flex-col gap-2">
            <Link href="/login" onClick={() => setIsOpen(false)}>
              <Button variant="outline" className="w-full">Iniciar Sesión</Button>
            </Link>
            <Link href="/register" onClick={() => setIsOpen(false)}>
              <Button className="w-full bg-primary">Registro</Button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
