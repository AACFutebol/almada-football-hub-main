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
    <header className="bg-primary" data-oid="wdtds:v">
      {/* Top section with logo */}
      <div className="container py-4" data-oid="229kgr9">
        <div
          className="flex items-center justify-center gap-4"
          data-oid="9n76gl9"
        >
          <Link to="/" className="flex items-center gap-4" data-oid="-7e5z46">
            <img
              alt="Almada Atlético Clube"
              className="h-16 w-auto"
              src="/lovable-uploads/669064bb-4008-4622-a291-2a4e14b140d0.png"
              data-oid="vgi-mi5"
            />

            <div className="text-center" data-oid="5zl:gmc">
              <h1
                className="text-2xl md:text-4xl font-bold text-primary-foreground"
                data-oid="fngigb4"
              >
                Almada Atlético Clube
              </h1>
              <p
                className="text-secondary font-semibold tracking-wider text-sm md:text-base"
                data-oid="0z.4gve"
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
        data-oid="mqmlno1"
      >
        <div className="container" data-oid="cb:cta8">
          {/* Desktop nav */}
          <ul
            className="hidden md:flex items-center justify-center gap-8 py-3"
            data-oid="a62fnca"
          >
            {navItems.map((item) => (
              <li key={item.path} data-oid="y-nmjf_">
                <Link
                  to={item.path}
                  className={cn(
                    "nav-link text-lg",
                    location.pathname === item.path && "nav-link-active",
                  )}
                  data-oid="ta.1se3"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Mobile menu button */}
          <div
            className="md:hidden flex justify-center py-3"
            data-oid="d22w5:t"
          >
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-primary-foreground p-2"
              data-oid=":9a:ac0"
            >
              {mobileMenuOpen ? (
                <X size={24} data-oid="cp4q_v6" />
              ) : (
                <Menu size={24} data-oid="9dx5v8-" />
              )}
            </button>
          </div>

          {/* Mobile nav */}
          {mobileMenuOpen && (
            <ul
              className="md:hidden flex flex-col items-center gap-4 pb-4"
              data-oid="eibnhje"
            >
              {navItems.map((item) => (
                <li key={item.path} data-oid="9ip79sk">
                  <Link
                    to={item.path}
                    className={cn(
                      "nav-link text-lg",
                      location.pathname === item.path && "nav-link-active",
                    )}
                    onClick={() => setMobileMenuOpen(false)}
                    data-oid="-a4i5le"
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
