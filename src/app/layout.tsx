import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Psiuu - O empurrão certo, no momento certo",
  description: "Psiuu é o novo aplicativo que revela interesses ocultos entre pessoas que já se conhecem.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="scroll-smooth">
      <body className={`${inter.variable} ${montserrat.variable} antialiased selection:bg-[#6F2CF4] selection:text-white`}>
        {children}
      </body>
    </html>
  );
}
