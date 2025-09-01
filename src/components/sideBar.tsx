"use client";

import { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";
import { LayoutDashboard, Power, Moon, Sun } from "lucide-react";
import { AddTask } from "./addTask";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";
import { useTheme } from "next-themes";

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const supabase = createClientComponentClient();
  const router = useRouter();

  // Este ref se pasa al input de AddTask
  const inputRef = useRef<HTMLInputElement>(null);

  const handleLogout = async () => {
    await supabase.auth.signOut({ scope: "global" });
    router.refresh();
  };

  const handleNuevaTarea = () => {
    if (collapsed) {
      setCollapsed(false);
      // Esperamos la animación antes de hacer focus
      setTimeout(() => inputRef.current?.focus(), 300);
    } else {
      inputRef.current?.focus();
    }
  };
  const { theme, setTheme, systemTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  const current = theme === "system" ? systemTheme : theme;
  const isDark = current === "dark";

  return (
    <aside
      className={cn(
        "transition-all duration-500 border-r bg-background h-full flex flex-col",
        collapsed ? "w-16" : "w-64"
      )}
    >
      <div className="flex items-center justify-between p-4">
        {!collapsed && <span className="text-lg font-bold">Menú</span>}
        <Button onClick={() => setCollapsed(!collapsed)}>
          <span className="text-sm text-muted-foreground">
            {collapsed ? "→" : "←"}
          </span>
        </Button>
      </div>

      <nav className="flex flex-col gap-1 px-2">
        <Button className="w-full justify-start" onClick={handleNuevaTarea}>
          <SidebarItem
            icon={<LayoutDashboard />}
            label="Nueva tarea"
            collapsed={collapsed}
          />
        </Button>
        <Button
          className="w-full justify-start"
          variant="ghost"
          onClick={() => setTheme(isDark ? "light" : "dark")}
        >
          <SidebarItem
            icon={
              isDark ? (
                <Sun className="h-5 w-5" />
              ) : (
                <Moon className="h-5 w-5" />
              )
            }
            label="Tema"
            collapsed={collapsed}
          />
        </Button>

        <Button className="w-full justify-start" onClick={handleLogout}>
          <SidebarItem icon={<Power />} label="LogOut" collapsed={collapsed} />
        </Button>
      </nav>

      {!collapsed && (
        <div className="p-4 border-t">
          {/* Pasamos el ref aquí */}
          <AddTask focusRef={inputRef} />
        </div>
      )}
    </aside>
  );
}

const SidebarItem = ({
  icon,
  label,
  collapsed,
}: {
  icon: React.ReactNode;
  label: string;
  collapsed: boolean;
}) => {
  return (
    <div className="flex items-center gap-2 p-2 rounded hover:bg-muted cursor-pointer">
      <span className="text-muted-foreground">{icon}</span>
      {!collapsed && <span className="text-sm text-foreground">{label}</span>}
    </div>
  );
};
