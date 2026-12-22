"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { logout } from "../login/actions";

const LINKS = [
  { href: "/admin", label: "Dasbor" },
  { href: "/admin/panitia", label: "Panitia" },
  { href: "/admin/log", label: "Riwayat Presensi" },
  { href: "/admin/manual", label: "Presensi Manual" },
  { href: "/admin/scan", label: "Pindai QR" },
  { href: "/admin/qr", label: "Kode QR" },
];

export function AdminNav() {
  const pathname = usePathname();
  const activeLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    activeLinkRef.current?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [pathname]);

  return LINKS.map(({ href, label }) => {
    const active = href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);
    return (
      <Link
        key={href}
        href={href}
        ref={active ? activeLinkRef : undefined}
        className={`nav-link shrink-0 ${active ? "nav-link-active" : ""}`}
        aria-current={active ? "page" : undefined}
      >
        {label}
      </Link>
    );
  });
}

const MOBILE_LINKS = [
  { href: "/admin/scan", label: "Pindai", icon: ScanIcon },
  { href: "/admin/manual", label: "Manual", icon: ManualIcon },
  { href: "/admin/log", label: "Riwayat", icon: HistoryIcon },
];

const MORE_PATHS = ["/admin", "/admin/panitia", "/admin/qr"];

export function MobileAdminNav() {
  const pathname = usePathname();
  const [moreOpen, setMoreOpen] = useState(false);
  const moreButtonRef = useRef<HTMLButtonElement>(null);
  const morePanelRef = useRef<HTMLDivElement>(null);
  const moreActive = MORE_PATHS.some((href) =>
    href === "/admin" ? pathname === href : pathname.startsWith(href),
  );

  useEffect(() => {
    if (!moreOpen) return;

    function handlePointerDown(event: PointerEvent) {
      const target = event.target as Node;
      if (
        !morePanelRef.current?.contains(target) &&
        !moreButtonRef.current?.contains(target)
      ) {
        setMoreOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMoreOpen(false);
        moreButtonRef.current?.focus();
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [moreOpen]);

  return (
    <div className="relative grid w-full grid-cols-4 gap-1">
      {MOBILE_LINKS.map(({ href, label, icon: Icon }) => {
        const active = pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            onClick={() => setMoreOpen(false)}
            className={`flex min-h-12 min-w-0 flex-col items-center justify-center gap-0.5 rounded-lg px-1 text-[0.6875rem] font-medium transition-colors active:bg-surface-muted ${
              active ? "bg-surface font-semibold text-ink" : "text-ink-muted hover:bg-surface/70"
            }`}
          >
            <Icon />
            <span className="truncate">{label}</span>
          </Link>
        );
      })}

      <button
        ref={moreButtonRef}
        type="button"
        aria-expanded={moreOpen}
        aria-controls="admin-mobile-more"
        onClick={() => setMoreOpen((open) => !open)}
        className={`flex min-h-12 min-w-0 flex-col items-center justify-center gap-0.5 rounded-lg px-1 text-[0.6875rem] font-medium transition-colors active:bg-surface-muted ${
          moreActive || moreOpen
            ? "bg-surface font-semibold text-ink"
            : "text-ink-muted hover:bg-surface/70"
        }`}
      >
        <MoreIcon />
        <span>Lainnya</span>
      </button>

      {moreOpen && (
        <div
          ref={morePanelRef}
          id="admin-mobile-more"
          className="absolute right-0 bottom-[calc(100%+0.5rem)] z-50 flex w-[min(18rem,calc(100vw-1rem))] flex-col gap-1 rounded-xl border border-line bg-ivory p-2 shadow-lg"
        >
          <MoreLink href="/admin" active={pathname === "/admin"} onNavigate={() => setMoreOpen(false)}>
            Dasbor
          </MoreLink>
          <MoreLink
            href="/admin/panitia"
            active={pathname.startsWith("/admin/panitia")}
            onNavigate={() => setMoreOpen(false)}
          >
            Panitia
          </MoreLink>
          <MoreLink href="/admin/qr" active={pathname.startsWith("/admin/qr")} onNavigate={() => setMoreOpen(false)}>
            Kode QR
          </MoreLink>
          <form action={logout}>
            <button
              className="btn btn-danger h-11 w-full justify-start px-3"
              type="submit"
            >
              Keluar
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

function MoreLink({
  href,
  active,
  onNavigate,
  children,
}: {
  href: string;
  active: boolean;
  onNavigate: () => void;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      onClick={onNavigate}
      className={`flex min-h-11 items-center rounded-lg px-3 text-sm font-medium transition-colors active:bg-surface-muted ${
        active ? "bg-surface-muted text-ink" : "text-ink-muted hover:bg-surface-muted hover:text-ink"
      }`}
    >
      {children}
    </Link>
  );
}

function ScanIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
      <path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M7 12h10" />
    </svg>
  );
}

function ManualIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
      <path d="M8 4.5h8M9 3h6v3H9zM6 5h-.5A1.5 1.5 0 0 0 4 6.5v13A1.5 1.5 0 0 0 5.5 21h13a1.5 1.5 0 0 0 1.5-1.5v-13A1.5 1.5 0 0 0 18.5 5H18M8 12h8M8 16h8" />
    </svg>
  );
}

function HistoryIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
      <path d="M3.5 12a8.5 8.5 0 1 0 2.4-5.9L3.5 8.5M3.5 4.5v4h4M12 7v5l3.5 2" />
    </svg>
  );
}

function MoreIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
      <circle cx="5" cy="12" r="1.7" />
      <circle cx="12" cy="12" r="1.7" />
      <circle cx="19" cy="12" r="1.7" />
    </svg>
  );
}

export function SignOut() {
  return (
    <form action={logout}>
      <button className="btn btn-danger h-11 w-full justify-start px-4 xl:h-9" type="submit">
        Keluar
      </button>
    </form>
  );
}
