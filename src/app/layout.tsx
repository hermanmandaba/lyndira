import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LYNDIRA — African Fashion",
  description:
    "Mode, beauté et solutions numériques — une marque africaine née pour inspirer le monde.",
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className="bg-surface text-ink font-sans overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
