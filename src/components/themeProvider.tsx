"use client";

import * as React from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";

// evitamos líos de tipos entre versiones
type TPProps = React.ComponentProps<typeof NextThemesProvider>;

export function ThemeProvider({ children, ...props }: TPProps) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      storageKey="task-vault-theme"
      {...props}
    >
      {children}
    </NextThemesProvider>
  );
}
