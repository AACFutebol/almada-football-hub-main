import { Facebook, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-card border-t border-border" data-oid="gx6kzwb">
      {/* Sponsors section */}
      <div className="container py-8" data-oid="k8azgp_">
        <div
          className="flex flex-wrap justify-center items-center gap-8 opacity-60"
          data-oid="j21jmqs"
        >
          {/* Placeholder for sponsors - can be added later */}
        </div>
      </div>

      {/* Copyright */}
      <div className="bg-muted py-4" data-oid="hl:2po7">
        <div className="container text-center" data-oid="x5etf14">
          <p className="text-muted-foreground text-sm" data-oid="2ubremr">
            © 2026 Almada Atlético Clube | Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
