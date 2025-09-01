// components/layout/Shell.tsx
import { ReactNode } from "react";
import { Header } from "./header";
import { Sidebar } from "./sideBar";
//import { SidebarWrapper } from "./sideBarWrapper";

export const Shell = ({ children }: { children: ReactNode }) => {
  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex flex-col flex-1 overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-6 bg-muted/40">
          {children}
        </main>
      </div>
    </div>
  );
};
