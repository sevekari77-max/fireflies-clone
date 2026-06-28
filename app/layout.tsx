import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { Toaster } from "sonner";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title:{
  default: "Fireflies Clone",
  template: "%s | Fireflies Clone",
},
  description:
    "AI-powered meeting notes, transcriptions, and insights for your entire team.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans`}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          {children}
          <Toaster
            position="top-right"
            toastOptions={{
              classNames: {
                toast: "rounded-xl shadow-lg border border-border text-sm",
              },
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
