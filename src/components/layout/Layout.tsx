import { Header } from "./Header";
import { Footer } from "./Footer";

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col" data-oid="zplfjaf">
      <Header data-oid="cb8yju8" />
      <main className="flex-1" data-oid="g0dulj6">
        {children}
      </main>
      <Footer data-oid="r.jol:5" />
    </div>
  );
}
