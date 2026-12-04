import "./globals.css";
import { Inter } from "next/font/google";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";
import { Toaster } from "react-hot-toast";

const inter = Inter({subsets:['latin'],variable:'--font-sans'});

export const metadata = {
  title: "Technology for Ground Transportation Operators | Treepz",
  description:
    "Treepz builds the technology that powers ground transportation: ticketing, cashless payment and trip records for parks, campuses, schools, companies and interstate operators.",
};

export default function RootLayout({ 
  children,
 }: Readonly<{
  children: ReactNode;
 }>) {
  return (
    <html lang="en" className={cn("font-sans", inter.variable)}>
      <body>{children}</body>
      <Toaster
          position="top-center"
          containerStyle={{ zIndex: 2147483648999 }}
          toastOptions={{ duration: 3500 }}
        />
    </html>
  );
}
