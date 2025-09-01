"use client";

import { supabase } from "@/lib/supabaseClient";
import { Button } from "@/components/ui/button";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export function Login() {
  const router = useRouter();

  // Si ya hay sesión, redirigir al home
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) {
        router.push("/"); // o /home
      }
    });
  }, [router]);

  const loginWithGoogle = async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
    });
    if (error) console.error("Error al iniciar sesión:", error.message);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background text-foreground gap-4">
      <h1 className="text-2xl font-bold">Iniciar sesión</h1>
      <Button onClick={loginWithGoogle} className="bg-blue-500 hover:bg-blue-600">
        Iniciar con Google
      </Button>
    </div>
  );
}
