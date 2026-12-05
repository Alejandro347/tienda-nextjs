import type { Metadata } from "next";
import { Familjen_Grotesk } from "next/font/google";
import Link from "next/link";
import { Suspense } from "react";
import { EnlaceCarrito } from "@/components/EnlaceCarrito";
import { MenuSesion } from "@/components/MenuSesion";
import "./globals.css";

const letra = Familjen_Grotesk({ subsets: ["latin"], variable: "--letra" });

export const metadata: Metadata = {
  title: { default: "Añil, productos de El Salvador", template: "%s | Añil" },
  description: "Café, hamacas, miel y artesanías de El Salvador.",
};

export default function Layout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={letra.variable}>
      <body>
        <header className="cabecera">
          <Link href="/" className="marca">Añil</Link>
          <nav aria-label="Principal">
            <Suspense>
              <MenuSesion />
            </Suspense>
            <EnlaceCarrito />
          </nav>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
