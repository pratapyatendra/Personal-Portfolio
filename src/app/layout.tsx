import type { Metadata } from "next";
import { Archivo_Black, Hind } from "next/font/google";
import "./globals.css";

const archivoBlack = Archivo_Black({
  weight: "400",
  variable: "--font-archivo",
  subsets: ["latin"],
});

const hind = Hind({
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-hind",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Yatendra Pratap | Data Engineer & Azure Specialist Portfolio",
  description: "Futuristic interactive ETL pipeline portfolio of Yatendra Pratap, Data Engineer specializing in PySpark, Databricks, Azure Data Factory, and Oracle PL/SQL.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${archivoBlack.variable} ${hind.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
