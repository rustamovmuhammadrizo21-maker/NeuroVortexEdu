"use client";

import { ThemeProvider } from "next-themes";
import { AuthProvider } from "@/components/AuthProvider";
import { ConsentGate } from "@/components/ConsentGate";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <AuthProvider>
        {children}
        <ConsentGate />
      </AuthProvider>
    </ThemeProvider>
  );
}
