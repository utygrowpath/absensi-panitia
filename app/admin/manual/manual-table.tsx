"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { clearAttendanceStatus, setAttendanceStatus } from "../actions";
import type { Panitia, Status } from "@/lib/types";

type Row = Panitia & { status: Status };

const CHOICES: { value: Status; label: string; chip: string; hover: string }[] = [
  {
    value: "hadir",
    label: "Hadir",
    chip: "chip-hadir",
    hover: "hover:bg-hadir-soft hover:text-hadir hover:border-hadir-line",
  },
  {
    value: "izin",
    label: "Izin",
    chip: "chip-izin",
    hover: "hover:bg-izin-soft hover:text-izin hover:border-izin-line",
  },
  {
    value: "alfa",
    label: "Alfa",
    chip: "chip-alfa",
    hover: "hover:bg-alfa-soft hover:text-alfa hover:border-alfa-line",
  },
];

export function ManualTable({ rows, date }: { rows: Row[]; date: string }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  const q = query.trim().toLowerCase();
  const visible = rows.filter(
    (r) =>
      !q ||
      r.nama.toLowerCase().includes(q) ||
      r.divisi.toLowerCase().includes(q) ||
      r.prodi.toLowerCase().includes(q),
  );

  function toggleStatus(memberId: string, currentStatus: Status | null, nextStatus: Status) {
    setError(null);
    startTransition(async () => {
      try {
        const formData = new FormData();
        formData.set("panitiaId", memberId);
        formData.set("date", date);
        if (currentStatus === nextStatus) {
          await clearAttendanceStatus(formData);
        } else {
          formData.set("status", nextStatus);
          await setAttendanceStatus(formData);
        }
        router.refresh();
      } catch (e) {
        setError(e instanceof Error ? e.message : "Gagal memperbarui presensi.");
      }
    });
  }

  return (
    <div className="flex flex-col gap-4">
      <input
        className="field max-w-64"
        type="search"
        placeholder="Search name, division…"
        aria-label="Search members"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      {error ? (
        <p role="alert" className="rounded-md bg-alfa-soft px-3 py-2 text-[0.8125rem] font-medium text-alfa">
          {error}
        </p>
      ) : null}

      {visible.length === 0 ? (
        <p className="panel px-5 py-8 text-center text-[0.875rem] text-ink-muted">
          No members match your search.
        </p>
      ) : (
        <div className="panel overflow-x-auto">
          <table className="w-full min-w-[44rem] border-collapse">
            <thead>
              <tr>
                <th className="th">Name</th>
                <th className="th">Division</th>
                <th className="th">Programme</th>
                <th className="th text-right">Status</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((member) => (
                <tr key={member.id} className="hover:bg-surface-muted">
                  <td className="td font-medium text-ink">{member.nama}</td>
                  <td className="td text-ink-muted">{member.divisi}</td>
                  <td className="td text-ink-muted">{member.prodi}</td>
                  <td className="td">
                    <div
                      className="flex justify-end gap-1.5"
                      role="group"
                      aria-label={`Status for ${member.nama}`}
                    >
                      {CHOICES.map((choice) => {
                        const active = member.status === choice.value;
                        return (
                          <button
                            key={choice.value}
                            type="button"
                            disabled={pending}
                            aria-pressed={active}
                            onClick={() => toggleStatus(member.id, member.status, choice.value)}
                            title={active ? `Klik lagi untuk membatalkan ${choice.label}` : undefined}
                            className={`btn h-7 px-2.5 text-[0.75rem] transition-all duration-150 ${
                              active
                                ? `${choice.chip} border`
                                : `btn-quiet border border-transparent ${choice.hover}`
                            }`}
                          >
                            {choice.label}
                          </button>
                        );
                      })}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
