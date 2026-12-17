"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { site } from "@/data/portfolio";
import { copy } from "@/data/copy";
import { Wordmark } from "./wordmark";
import { useScrollHeader } from "@/hooks/use-scroll-header";

function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  try {
    localStorage.setItem("veluee-theme", next);
  } catch {
    /* Session preference still applies. */
  }
}

function ConsultationShortcut() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const hero = document.getElementById("intro");
    const contact = document.getElementById("contact");
    if (!hero || !contact) return;
    const refresh = () => {
      setVisible(
        hero.getBoundingClientRect().bottom <= 0 &&
          contact.getBoundingClientRect().top > window.innerHeight,
      );
    };
    const observer = new IntersectionObserver(refresh);
    observer.observe(hero);
    observer.observe(contact);
    refresh();
    return () => observer.disconnect();
  }, []);
  return visible ? (
    <a className="quick-consult night action" href="#contact">
      {copy.cta} <ArrowUpRight size={17} />
    </a>
  ) : null;
}

export function Header() {
  const path = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const { hidden, scrolled } = useScrollHeader(headerRef);
  useEffect(() => {
    if (!open) return;
    headerRef.current?.querySelector<HTMLAnchorElement>("nav a")?.focus();
    const desktop = window.matchMedia("(min-width: 1081px)");
    const collapse = () => setOpen(false);
    const close = (event: Event) => {
      if (!headerRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("focusin", close);
    desktop.addEventListener("change", collapse);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("focusin", close);
      desktop.removeEventListener("change", collapse);
    };
  }, [open]);
  return (
    <>
      <header
        ref={headerRef}
        className={
          "site-header bleed" + (path === "/" && !scrolled ? " night" : "")
        }
        data-hidden={hidden && !open}
        data-open={open}
        onKeyDown={(event) => {
          if (event.key === "Escape" && open) {
            setOpen(false);
            menuRef.current?.focus();
          }
        }}
        onClick={(event) => {
          if ((event.target as Element).closest("a")) setOpen(false);
        }}
      >
        <div className="frame nav-frame">
          <Wordmark />
          <nav aria-label="Main navigation" id="primary-navigation">
            {site.navigation.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="nav-utilities">
            <button
              className="theme-toggle"
              type="button"
              onClick={toggleTheme}
            >
              <span className="light-choice">
                <Sun size={20} />
                <span className="sr-only">Use light theme</span>
              </span>
              <span className="dark-choice">
                <Moon size={19} />
                <span className="sr-only">Use dark theme</span>
              </span>
            </button>
            <Link className="nav-cta" href="/#contact">
              <span>{copy.cta}</span>
              <span>Free consultation</span>
              <ArrowUpRight size={17} />
            </Link>
            <button
              ref={menuRef}
              className="menu-toggle"
              type="button"
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-controls="primary-navigation"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      {path === "/" && <ConsultationShortcut />}
    </>
  );
}

export function RevealOnScroll() {
  useEffect(() => {
    const panels = document.querySelectorAll(
      "main > section:not(#intro), [data-steps]",
    );
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          if (entry.isIntersecting) {
            entry.target.classList.add("has-entered");
            observer.unobserve(entry.target);
          }
      },
      { rootMargin: "0px 0px -4%" },
    );
    panels.forEach((panel) => observer.observe(panel));
    return () => observer.disconnect();
  }, []);
  return null;
}
