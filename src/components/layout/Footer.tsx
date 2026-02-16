import { Facebook, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-card border-t border-border" data-oid="lm2t1_7">
      {/* Sponsors section */}
      <div className="container py-8" data-oid="jzjodkf">
        <div
          className="flex flex-wrap justify-center items-center gap-8 opacity-60"
          data-oid="zkao01z"
        >
          {/* Placeholder for sponsors - can be added later */}
        </div>
      </div>

      {/* Copyright */}
      <div className="bg-muted py-4" data-oid="pnjazq8">
        <div className="container text-center" data-oid="_2jh0u-">
          <p className="text-muted-foreground text-sm" data-oid="kcj8v_b">
            © 2026 Almada Atlético Clube | Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
