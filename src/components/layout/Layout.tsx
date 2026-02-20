import { Header } from "./Header";
import { Footer } from "./Footer";

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col" data-oid="t9yevim">
      <Header data-oid="l1mspke" />
      <main className="flex-1" data-oid="14ygxhq">
        {children}
      </main>
      <Footer data-oid="9ulo3r5" />
    </div>
  );
}
