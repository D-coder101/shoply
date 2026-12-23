import type { Metadata } from "next";
import "./globals.css";

import { poppins } from "@/lib/fonts";
import Footer from "@/components/layout/footer";
import Header from "@/components/layout/header";

export const metadata: Metadata = {
  title: {
    template: "%s | Shoply",
    default: "Welcome | Shoply",
  },
  description:
    "Shoply Nigeria | Online Shopping for Electronics, Fashion, Home, Beauty & Sport",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={` ${poppins.variable} h-full antialiased`}>
      <body className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1">{children}</main>

        <Footer />
      </body>
    </html>
  );
}
