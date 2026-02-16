import { Header } from "./Header";
import { Footer } from "./Footer";

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col" data-oid="auid_gi">
      <Header data-oid="-f7iu76" />
      <main className="flex-1" data-oid="dxut:yr">
        {children}
      </main>
      <Footer data-oid="zmo_6r:" />
    </div>
  );
}
