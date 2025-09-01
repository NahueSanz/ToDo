import { ReactNode } from "react";
import { ThemeProvider } from "../components/themeProvider";
import { Shell } from "../components/shell";
import { SupabaseProvider } from "@/lib/supabaseProvider";
import { TooltipProvider } from "@/components/ui/tooltip"; // <- importar
import "@/app/globals.css";

export const metadata = {
  title: "Task Vault",
  description: "App de gestión de tareas tipo kanban",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className="bg-background text-foreground">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <TooltipProvider>
            <SupabaseProvider>
              <Shell>{children}</Shell>
            </SupabaseProvider>
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
