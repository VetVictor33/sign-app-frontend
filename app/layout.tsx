import { Toaster } from "sonner";
import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign App",
  description:
    "Aplicação para gerenciamento de documentos e assinaturas digitais",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>
        <header className="bg-black text-white py-4">
          <div className="max-w-3xl mx-auto px-6  items-center">
            <h1 className="text-lg font-semibold">
              <span style={{ color: "#00a859" }}>Sign</span>App
            </h1>
          </div>
        </header>

        {children}

        <Toaster position="top-right" />
      </body>
    </html>
  );
}
