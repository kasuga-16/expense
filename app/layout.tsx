import type { Metadata } from "next";
import { Space_Grotesk, Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { ExpenseProvider } from "@/hooks/useExpenses";
import { ToastProvider } from "@/hooks/useToast";
import Sidebar from "@/components/Sidebar";
import Toaster from "@/components/Toaster";

const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Ledger — Expense Tracker",
  description: "A clean, modern way to track where your money goes.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${display.variable} ${body.variable} ${mono.variable} font-body`}
      >
        <ExpenseProvider>
          <ToastProvider>
            <div className="flex min-h-screen">
              <Sidebar />
              <main className="flex-1 min-w-0 pb-20 md:pb-0">
                {children}
              </main>
            </div>
            <Toaster />
          </ToastProvider>
        </ExpenseProvider>
      </body>
    </html>
  );
}
