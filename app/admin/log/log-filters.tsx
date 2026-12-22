"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useRef, useTransition } from "react";

export function LogFilters({ divisions }: { divisions: string[] }) {
  const router = useRouter();
  const params = useSearchParams();
  const formRef = useRef<HTMLFormElement>(null);
  const [isPending, startTransition] = useTransition();

  function updateFilters() {
    const data = new FormData(formRef.current!);
    const next = new URLSearchParams();
    const date = String(data.get("date") ?? "");
    const divisi = String(data.get("divisi") ?? "");
    if (date) next.set("date", date);
    if (divisi) next.set("divisi", divisi);
    startTransition(() => {
      router.replace(`/admin/log${next.size ? `?${next}` : ""}`);
    });
  }

  return (
    <form
      ref={formRef}
      className="flex flex-wrap items-end gap-3"
      onSubmit={(e) => {
        e.preventDefault();
        updateFilters();
      }}
    >
      <div>
        <label className="label" htmlFor="log-date">
          Tanggal
        </label>
        <input
          className="field w-auto"
          id="log-date"
          name="date"
          type="date"
          defaultValue={params.get("date") ?? ""}
          onChange={updateFilters}
        />
      </div>

      <div>
        <label className="label" htmlFor="log-division">
          Divisi
        </label>
        <select
          className="field w-auto max-w-56"
          id="log-division"
          name="divisi"
          defaultValue={params.get("divisi") ?? ""}
          onChange={updateFilters}
        >
          <option value="">All divisions</option>
          {divisions.map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>
      </div>

      <button
        className="btn btn-danger"
        type="button"
        onClick={() =>
          startTransition(() => {
            router.push("/admin/log");
          })
        }
      >
        Bersihkan
      </button>
      {isPending && (
        <p
          className="flex min-h-9 items-center gap-2 text-[0.8125rem] font-medium text-ink-muted"
          role="status"
          aria-live="polite"
        >
          <span
            aria-hidden="true"
            className="h-4 w-4 animate-spin rounded-full border-2 border-line-strong border-t-navy motion-reduce:animate-none"
          />
          Memuat data presensi…
        </p>
      )}
    </form>
  );
}
