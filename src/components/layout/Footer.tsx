import { Facebook, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-card border-t border-border" data-oid="sypipbn">
      {/* Sponsors section */}
      <div className="container py-8" data-oid="k2ulv1x">
        <div
          className="flex flex-wrap justify-center items-center gap-8 opacity-60"
          data-oid="vddezbp"
        >
          {/* Placeholder for sponsors - can be added later */}
        </div>
      </div>

      {/* Copyright */}
      <div className="bg-muted py-4" data-oid="d1b.-:c">
        <div className="container text-center" data-oid="spfl_hh">
          <p className="text-muted-foreground text-sm" data-oid="-bcqm3j">
            © 2026 Almada Atlético Clube | Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
