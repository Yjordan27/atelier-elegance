
"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAuth, useFirestore } from "@/firebase";
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signInWithPopup, 
  GoogleAuthProvider,
  User
} from "firebase/auth";
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";
import { toast } from "@/hooks/use-toast";
import { Loader2, Mail, Lock, User as UserIcon, Phone, ArrowRight } from "lucide-react";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const auth = useAuth();
  const firestore = useFirestore();
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState<"auth" | "phone">("auth");
  const [pendingUser, setPendingUser] = useState<User | null>(null);
  const redirect = searchParams.get("redirect") || "/";

  const handleAuth = async (e: React.FormEvent<HTMLFormElement>, mode: "login" | "register") => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    const name = formData.get("name") as string;
    const phone = formData.get("phone") as string;

    try {
      if (mode === "register") {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;
        
        const role = email.toLowerCase().includes("admin") ? "ADMIN" : "CLIENT";

        await setDoc(doc(firestore, "users", user.uid), {
          uid: user.uid,
          name: name || user.displayName || "Usuario",
          email: user.email,
          phone: phone || "",
          role: role,
          createdAt: serverTimestamp(),
        });

        toast({ title: "Cuenta creada", description: `Bienvenido, ${name}!` });
      } else {
        await signInWithEmailAndPassword(auth, email, password);
        toast({ title: "Sesión iniciada", description: "¡Qué bueno verte de nuevo!" });
      }
      router.push(redirect);
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Error de autenticación",
        description: error.message || "Ocurrió un problema, intenta de nuevo.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setLoading(true);
    const provider = new GoogleAuthProvider();
    try {
      const userCredential = await signInWithPopup(auth, provider);
      const user = userCredential.user;

      // Verificar si el usuario ya tiene perfil en Firestore
      const userDoc = await getDoc(doc(firestore, "users", user.uid));

      if (userDoc.exists()) {
        toast({ title: "Sesión iniciada", description: "Acceso con Google exitoso." });
        router.push(redirect);
      } else {
        // Nuevo usuario de Google, necesitamos su teléfono
        setPendingUser(user);
        setStep("phone");
      }
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Error con Google",
        description: error.message,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCompleteProfile = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!pendingUser) return;

    setLoading(true);
    const formData = new FormData(e.currentTarget);
    const phone = formData.get("phone") as string;

    try {
      await setDoc(doc(firestore, "users", pendingUser.uid), {
        uid: pendingUser.uid,
        name: pendingUser.displayName || "Usuario Google",
        email: pendingUser.email,
        phone: phone,
        role: "CLIENT",
        createdAt: serverTimestamp(),
      });

      toast({ title: "Perfil completado", description: "¡Bienvenido a TramaPro!" });
      router.push(redirect);
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Error al guardar",
        description: "No se pudo completar el perfil.",
      });
    } finally {
      setLoading(false);
    }
  };

  if (step === "phone") {
    return (
      <Card className="w-full max-w-md border border-slate-200 shadow-xl rounded-[2.5rem] overflow-hidden bg-white">
        <form onSubmit={handleCompleteProfile}>
          <CardHeader className="text-center space-y-2 py-8">
            <CardTitle className="text-3xl font-headline text-primary">Casi listo</CardTitle>
            <CardDescription>Para finalizar tu registro, necesitamos un número de contacto válido para WhatsApp o llamadas.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="phone-complete">WhatsApp / Teléfono</Label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input 
                  id="phone-complete" 
                  name="phone" 
                  placeholder="Ej. +1 234 567 890" 
                  className="pl-10 h-12 rounded-xl focus:ring-primary" 
                  required 
                />
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-4 py-8">
            <Button type="submit" className="w-full h-12 rounded-xl font-bold text-lg bg-accent hover:bg-accent/90 text-white shadow-lg shadow-accent/10" disabled={loading}>
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Finalizar Registro"}
            </Button>
          </CardFooter>
        </form>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-md border border-slate-200 shadow-xl rounded-[2.5rem] overflow-hidden bg-white">
      <Tabs defaultValue="login" className="w-full">
        <TabsList className="grid w-full grid-cols-2 rounded-none h-14 bg-slate-100/50">
          <TabsTrigger value="login" className="data-[state=active]:bg-white data-[state=active]:text-primary font-bold transition-all">Inicia Sesión</TabsTrigger>
          <TabsTrigger value="register" className="data-[state=active]:bg-white data-[state=active]:text-primary font-bold transition-all">Regístrate</TabsTrigger>
        </TabsList>
        
        <TabsContent value="login" className="mt-0">
          <form onSubmit={(e) => handleAuth(e, "login")}>
            <CardHeader className="text-center space-y-2 py-8">
              <CardTitle className="text-3xl font-headline text-primary">Bienvenido</CardTitle>
              <CardDescription>Accede a tu cuenta para gestionar tus pedidos.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email-login">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input id="email-login" name="email" type="email" placeholder="tu@email.com" className="pl-10 h-12 rounded-xl focus:ring-primary" required />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="password-login">Contraseña</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input id="password-login" name="password" type="password" placeholder="••••••••" className="pl-10 h-12 rounded-xl focus:ring-primary" required />
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex flex-col gap-4 py-8">
              <Button type="submit" className="w-full h-12 rounded-xl font-bold text-lg shadow-lg shadow-primary/10" disabled={loading}>
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Entrar"}
              </Button>
              <div className="relative w-full">
                <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-slate-100" /></div>
                <div className="relative flex justify-center text-xs uppercase"><span className="bg-white px-2 text-muted-foreground">O continúa con</span></div>
              </div>
              <Button type="button" variant="outline" className="w-full h-12 rounded-xl border-slate-200 hover:bg-slate-50 font-bold" onClick={handleGoogleSignIn} disabled={loading}>
                Google
              </Button>
            </CardFooter>
          </form>
        </TabsContent>

        <TabsContent value="register" className="mt-0">
          <form onSubmit={(e) => handleAuth(e, "register")}>
            <CardHeader className="text-center space-y-2 py-8">
              <CardTitle className="text-3xl font-headline text-primary">Crea tu Cuenta</CardTitle>
              <CardDescription>Únete a TramaPro para tus proyectos textiles.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name-reg">Nombre Completo</Label>
                <div className="relative">
                  <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input id="name-reg" name="name" placeholder="Ej. Juan Pérez" className="pl-10 h-12 rounded-xl focus:ring-primary" required />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="email-reg">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input id="email-reg" name="email" type="email" placeholder="tu@email.com" className="pl-10 h-12 rounded-xl focus:ring-primary" required />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone-reg">WhatsApp / Teléfono</Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input id="phone-reg" name="phone" placeholder="Ej. +1 234 567 890" className="pl-10 h-12 rounded-xl focus:ring-primary" required />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="password-reg">Contraseña</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input id="password-reg" name="password" type="password" placeholder="Mínimo 6 caracteres" className="pl-10 h-12 rounded-xl focus:ring-primary" required minLength={6} />
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex flex-col gap-4 py-8">
              <Button type="submit" className="w-full h-12 rounded-xl font-bold text-lg bg-accent hover:bg-accent/90 text-white shadow-lg shadow-accent/10" disabled={loading}>
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Crear Cuenta"}
              </Button>
            </CardFooter>
          </form>
        </TabsContent>
      </Tabs>
    </Card>
  );
}

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Navbar />
      <main className="flex-1 flex items-center justify-center p-4 bg-slate-50/50">
        <Suspense fallback={<div className="flex items-center gap-2 text-primary font-bold"><Loader2 className="animate-spin" /> Cargando acceso...</div>}>
          <LoginForm />
        </Suspense>
      </main>
    </div>
  );
}
