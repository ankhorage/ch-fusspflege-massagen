'use client';
import { ThemeProvider } from 'next-themes';
import type { ReactNode } from 'react';
/*** Apply the system-aware theme. */
export default function Theme({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      {children}
    </ThemeProvider>
  );
}
