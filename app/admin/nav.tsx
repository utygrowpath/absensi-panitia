"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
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

  return LINKS.map(({ href, label }) => {
    const active = href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);
    return (
      <Link
        key={href}
        href={href}
        className={`nav-link shrink-0 ${active ? "nav-link-active" : ""}`}
        aria-current={active ? "page" : undefined}
      >
        {label}
      </Link>
    );
  });
}

export function SignOut() {
  return (
    <form action={logout}>
      <button className="btn btn-danger w-full justify-start" type="submit">
        Keluar
      </button>
    </form>
  );
}
