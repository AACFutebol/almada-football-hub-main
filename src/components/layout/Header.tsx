import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
const navItems = [
  {
    label: "Início",
    path: "/",
  },
  {
    label: "Futebol",
    path: "/futebol",
  },
  {
    label: "Documentação",
    path: "/documentacao",
  },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  return (
    <header className="bg-primary" data-oid="rws35yi">
      {/* Top section with logo */}
      <div className="container py-4" data-oid=".3w1nln">
        <div
          className="flex items-center justify-center gap-4"
          data-oid="te:i3s8"
        >
          <Link to="/" className="flex items-center gap-4" data-oid="mqaxp8s">
            <img
              alt="Almada Atlético Clube"
              className="h-16 w-auto"
              src="/lovable-uploads/669064bb-4008-4622-a291-2a4e14b140d0.png"
              data-oid="u24-9vj"
            />

            <div className="text-center" data-oid="q5y9ii-">
              <h1
                className="text-2xl md:text-4xl font-bold text-primary-foreground"
                data-oid="5numxzv"
              >
                Almada Atlético Clube
              </h1>
              <p
                className="text-secondary font-semibold tracking-wider text-sm md:text-base"
                data-oid="s2d6cpc"
              >
                #ALMADAÉFORÇA
              </p>
            </div>
          </Link>
        </div>
      </div>

      {/* Navigation bar */}
      <nav
        className="bg-primary border-t border-primary-foreground/20"
        data-oid="yv.mpf5"
      >
        <div className="container" data-oid="d8nz9xu">
          {/* Desktop nav */}
          <ul
            className="hidden md:flex items-center justify-center gap-8 py-3"
            data-oid="z0wrrmy"
          >
            {navItems.map((item) => (
              <li key={item.path} data-oid="1igq.3o">
                <Link
                  to={item.path}
                  className={cn(
                    "nav-link text-lg",
                    location.pathname === item.path && "nav-link-active",
                  )}
                  data-oid="-tik2ig"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Mobile menu button */}
          <div
            className="md:hidden flex justify-center py-3"
            data-oid="62zl3z1"
          >
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-primary-foreground p-2"
              data-oid="s_c4sa3"
            >
              {mobileMenuOpen ? (
                <X size={24} data-oid="lar_1h4" />
              ) : (
                <Menu size={24} data-oid="da65cli" />
              )}
            </button>
          </div>

          {/* Mobile nav */}
          {mobileMenuOpen && (
            <ul
              className="md:hidden flex flex-col items-center gap-4 pb-4"
              data-oid="lmi5.1w"
            >
              {navItems.map((item) => (
                <li key={item.path} data-oid="uar7uox">
                  <Link
                    to={item.path}
                    className={cn(
                      "nav-link text-lg",
                      location.pathname === item.path && "nav-link-active",
                    )}
                    onClick={() => setMobileMenuOpen(false)}
                    data-oid="8yw6orw"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </nav>
    </header>
  );
}
