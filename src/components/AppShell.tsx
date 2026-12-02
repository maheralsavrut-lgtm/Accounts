import React from 'react';
import { Footer } from './Footer';
import { Header } from './Header';

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-[#F4F6F9] dark:bg-[#06070A] text-[#0B0E14] dark:text-[#EEF1F6]">
      <Header />
      <main className="flex-1 flex flex-col bb-ambient-grid">{children}</main>
      <Footer />
    </div>
  );
}
