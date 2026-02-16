import { Header } from "./Header";
import { Footer } from "./Footer";

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col" data-oid="529ib_f">
      <Header data-oid="wm0036t" />
      <main className="flex-1" data-oid="qr0t3dz">
        {children}
      </main>
      <Footer data-oid="33e34yx" />
    </div>
  );
}
