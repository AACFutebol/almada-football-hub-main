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
    <header className="bg-primary" data-oid="4yyimd2">
      {/* Top section with logo */}
      <div className="container py-4" data-oid="k79_o0v">
        <div
          className="flex items-center justify-center gap-4"
          data-oid="wb3qq-q"
        >
          <Link to="/" className="flex items-center gap-4" data-oid="0i2blyo">
            <img
              alt="Almada Atlético Clube"
              className="h-16 w-auto"
              src="/lovable-uploads/669064bb-4008-4622-a291-2a4e14b140d0.png"
              data-oid="zet8m7e"
            />

            <div className="text-center" data-oid="3:ey7k8">
              <h1
                className="text-2xl md:text-4xl font-bold text-primary-foreground"
                data-oid="at8corx"
              >
                Almada Atlético Clube
              </h1>
              <p
                className="text-secondary font-semibold tracking-wider text-sm md:text-base"
                data-oid="upnf5o_"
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
        data-oid="2fx:e8."
      >
        <div className="container" data-oid="il29:lf">
          {/* Desktop nav */}
          <ul
            className="hidden md:flex items-center justify-center gap-8 py-3"
            data-oid="h4r8dpm"
          >
            {navItems.map((item) => (
              <li key={item.path} data-oid="6-4ht5b">
                <Link
                  to={item.path}
                  className={cn(
                    "nav-link text-lg",
                    location.pathname === item.path && "nav-link-active",
                  )}
                  data-oid="0gsibwp"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Mobile menu button */}
          <div
            className="md:hidden flex justify-center py-3"
            data-oid="s73_bfa"
          >
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-primary-foreground p-2"
              data-oid="pb.2i_z"
            >
              {mobileMenuOpen ? (
                <X size={24} data-oid="4.9n97e" />
              ) : (
                <Menu size={24} data-oid="xsr2o3j" />
              )}
            </button>
          </div>

          {/* Mobile nav */}
          {mobileMenuOpen && (
            <ul
              className="md:hidden flex flex-col items-center gap-4 pb-4"
              data-oid="wp4ue5p"
            >
              {navItems.map((item) => (
                <li key={item.path} data-oid="j3:dkv3">
                  <Link
                    to={item.path}
                    className={cn(
                      "nav-link text-lg",
                      location.pathname === item.path && "nav-link-active",
                    )}
                    onClick={() => setMobileMenuOpen(false)}
                    data-oid="-tzvog_"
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
