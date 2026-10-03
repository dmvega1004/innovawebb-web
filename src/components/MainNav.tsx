"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { mainNavLinks } from "@/lib/navigation";

const mobileMenuId = "main-nav-mobile";

function isActiveLink(pathname: string, href: string): boolean {
  // También cuenta como activa una subpágina, p. ej. /casos/taelco dentro de /casos.
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function MainNav() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [lastPathname, setLastPathname] = useState(pathname);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // Cierra el menú al cambiar de página. Es el patrón que recomienda React para
  // ajustar estado cuando cambia un valor: se hace durante el render, sin useEffect.
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setIsOpen(false);
  }

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        // Devuelve el foco al botón para que el usuario de teclado no lo pierda.
        menuButtonRef.current?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <nav aria-label="Principal">
      <ul className="hidden items-center gap-6 md:flex">
        {mainNavLinks.map((link) => {
          const isActive = isActiveLink(pathname, link.href);
          return (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={
                  isActive
                    ? "text-brand-ink underline decoration-brand-cyan decoration-2 underline-offset-8"
                    : "text-brand-steel hover:text-brand-ink"
                }
              >
                {link.label}
              </Link>
            </li>
          );
        })}
      </ul>

      <button
        ref={menuButtonRef}
        type="button"
        className="flex h-11 w-11 items-center justify-center rounded-md text-brand-ink md:hidden"
        aria-expanded={isOpen}
        aria-controls={mobileMenuId}
        aria-label="Menú de navegación"
        onClick={() => setIsOpen(!isOpen)}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          {isOpen ? (
            <path d="M6 6l12 12M18 6L6 18" />
          ) : (
            <path d="M4 7h16M4 12h16M4 17h16" />
          )}
        </svg>
      </button>

      {/* Se oculta con el atributo hidden en lugar de no renderizarlo, para que
          aria-controls apunte siempre a un elemento que existe. */}
      <div
        id={mobileMenuId}
        hidden={!isOpen}
        className="absolute inset-x-0 top-full border-b border-brand-ink/10 bg-white md:hidden"
      >
        <ul className="px-4 py-2">
          {mainNavLinks.map((link) => {
            const isActive = isActiveLink(pathname, link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  // Cierra también si se pulsa el enlace de la página actual,
                  // donde la ruta no cambia.
                  onClick={() => setIsOpen(false)}
                  className={`block py-3 ${
                    isActive
                      ? "font-bold text-brand-ink"
                      : "text-brand-steel hover:text-brand-ink"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
