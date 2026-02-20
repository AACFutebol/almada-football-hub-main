import { Facebook, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-card border-t border-border" data-oid="fdj-ii6">
      {/* Sponsors section */}
      <div className="container py-8" data-oid="4:0yqwl">
        <div
          className="flex flex-wrap justify-center items-center gap-8 opacity-60"
          data-oid="sjzi8k1"
        >
          {/* Placeholder for sponsors - can be added later */}
        </div>
      </div>

      {/* Copyright */}
      <div className="bg-muted py-4" data-oid="77le_t9">
        <div className="container text-center" data-oid="iikpyy.">
          <p className="text-muted-foreground text-sm" data-oid="9h.iu2m">
            © 2026 Almada Atlético Clube | Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
