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
    <header className="bg-primary" data-oid="4nhhj9h">
      {/* Top section with logo */}
      <div className="container py-4" data-oid="j03-vtl">
        <div
          className="flex items-center justify-center gap-4"
          data-oid="9by-09l"
        >
          <Link to="/" className="flex items-center gap-4" data-oid="y642pek">
            <img
              alt="Almada Atlético Clube"
              className="h-16 w-auto"
              src="/lovable-uploads/669064bb-4008-4622-a291-2a4e14b140d0.png"
              data-oid="lmp1abj"
            />

            <div className="text-center" data-oid="e.v9mz:">
              <h1
                className="text-2xl md:text-4xl font-bold text-primary-foreground"
                data-oid="sl8wnt5"
              >
                Almada Atlético Clube
              </h1>
              <p
                className="text-secondary font-semibold tracking-wider text-sm md:text-base"
                data-oid="7_57ax:"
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
        data-oid="n0hfzxw"
      >
        <div className="container" data-oid="7v2-do6">
          {/* Desktop nav */}
          <ul
            className="hidden md:flex items-center justify-center gap-8 py-3"
            data-oid="xujll0f"
          >
            {navItems.map((item) => (
              <li key={item.path} data-oid="-1hcwk9">
                <Link
                  to={item.path}
                  className={cn(
                    "nav-link text-lg",
                    location.pathname === item.path && "nav-link-active",
                  )}
                  data-oid="n6tg9vr"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Mobile menu button */}
          <div
            className="md:hidden flex justify-center py-3"
            data-oid="_h_zwvi"
          >
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-primary-foreground p-2"
              data-oid="hxsm3xa"
            >
              {mobileMenuOpen ? (
                <X size={24} data-oid="v54q8-." />
              ) : (
                <Menu size={24} data-oid="vssyfj7" />
              )}
            </button>
          </div>

          {/* Mobile nav */}
          {mobileMenuOpen && (
            <ul
              className="md:hidden flex flex-col items-center gap-4 pb-4"
              data-oid="1sks02d"
            >
              {navItems.map((item) => (
                <li key={item.path} data-oid="x-o2czo">
                  <Link
                    to={item.path}
                    className={cn(
                      "nav-link text-lg",
                      location.pathname === item.path && "nav-link-active",
                    )}
                    onClick={() => setMobileMenuOpen(false)}
                    data-oid="8l0m8ym"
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
