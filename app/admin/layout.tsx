import { connection } from "next/server";
import type { Metadata } from "next";
import Image from "next/image";
import { requireAdmin } from "@/lib/auth";
import { AdminNav, MobileAdminNav, SignOut } from "./nav";

// Admin routes always need the session cookie and live attendance rows, so they
// block on purpose instead of shipping a static shell.
export const instant = false;

export const metadata: Metadata = {
  title: "Admin | Presensi Panitia",
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Session checks read the clock; keep them out of the prerender pass.
  await connection();
  await requireAdmin();

  return (
    <div className="flex min-h-screen flex-col xl:flex-row">
      {/* Sticky so long pages (the QR sheet) scroll the content, not the nav. */}
      <aside className="flex flex-col border-b border-line bg-chrome xl:sticky xl:top-0 xl:h-screen xl:w-60 xl:flex-none xl:self-start xl:overflow-y-auto xl:border-r xl:border-b-0">
        <div className="flex items-center justify-between gap-3 px-4 py-3 xl:block xl:px-5 xl:py-4">
          <div className="flex min-w-0 items-center gap-3 xl:block">
            <Image
              src="/assets/season4/gowpaths4.png"
              alt="Growpath Season 4"
              width={40}
              height={49}
              priority
              className="mb-0 h-10 w-auto shrink-0 xl:mb-2.5 xl:h-auto"
            />
            <p className="truncate text-[0.9375rem] font-semibold tracking-tight text-ink xl:whitespace-normal">
              Presensi Panitia
            </p>
            <p className="mt-0.5 hidden text-[0.75rem] text-ink-faint xl:block">
              Panel kontrol hari acara
            </p>
          </div>
        </div>

        <nav aria-label="Navigasi admin" className="hidden xl:flex xl:flex-col xl:px-3 xl:pb-5">
          <AdminNav />
        </nav>

        <div className="mt-auto hidden px-3 pb-4 xl:block">
          <SignOut />
        </div>
      </aside>

      <main className="relative flex-1 overflow-x-hidden px-4 pt-4 pb-[calc(5rem+env(safe-area-inset-bottom))] sm:px-8 sm:pt-8 xl:px-10 xl:pb-8">
        <img
          src="/motif/motif1.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none fixed right-0 bottom-0 hidden h-80 w-80 select-none object-contain opacity-[0.04] xl:block"
        />
        <div className="relative z-10 mx-auto w-full max-w-6xl">{children}</div>
      </main>

      <nav
        aria-label="Navigasi admin mobile"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-chrome px-2 pt-1 pb-[calc(0.25rem+env(safe-area-inset-bottom))] shadow-[0_-4px_16px_rgb(48_48_47_/_0.08)] xl:hidden"
      >
        <MobileAdminNav />
      </nav>
    </div>
  );
}
