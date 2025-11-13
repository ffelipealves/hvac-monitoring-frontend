import Sidebar from "@/components/layout/Sidebar";
import "./globals.css";


export const metadata = {
  title: "Monitoring Dashboard",
  description: "Painel de monitoramento de unidades e ar-condicionados",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="flex min-h-screen bg-gray-100 text-gray-900">
        <Sidebar />
        <main className="flex-1 p-8 overflow-y-auto">{children}</main>
      </body>
    </html>
  );
}
