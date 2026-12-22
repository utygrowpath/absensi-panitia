"use client";

import dynamic from "next/dynamic";
import { useCallback, useRef, useState } from "react";
import { scanAttendance } from "../actions";

// html5-qrcode touches `window` at import time, so it must load on the client only.
const QrScanner = dynamic(() => import("./qr-scanner"), { ssr: false });

type Result =
  | { tone: "ok"; title: string; detail: string }
  | { tone: "warn"; title: string; detail: string }
  | { tone: "error"; title: string; detail: string };

const OUTCOME_TEXT = {
  marked: { tone: "ok", title: "Berhasil presensi" },
  already: { tone: "warn", title: "Sudah presensi sebelumnya" },
  corrected: { tone: "ok", title: "Status diperbarui" },
  unknown: { tone: "error", title: "QR tidak dikenali" },
} as const;

export function Scanner() {
  const [result, setResult] = useState<Result | null>(null);
  const [manual, setManual] = useState("");
  const [busy, setBusy] = useState(false);
  const lockRef = useRef(false);

  const handleToken = useCallback(async (token: string) => {
    if (lockRef.current) return;
    lockRef.current = true;
    setBusy(true);
    try {
      const outcome = await scanAttendance(token);
      const meta = OUTCOME_TEXT[outcome.kind];
      const detail =
        outcome.kind === "unknown"
          ? "Kode ini tidak terdaftar di daftar panitia."
          : outcome.kind === "already"
            ? `${outcome.nama} · ${outcome.divisi} · presensi pertama pukul ${formatClock(outcome.at)}`
            : outcome.kind === "corrected"
              ? `${outcome.nama} · ${outcome.divisi} · sebelumnya ${outcome.from}`
              : `${outcome.nama} · ${outcome.divisi}`;
      setResult({ tone: meta.tone, title: meta.title, detail });
    } catch (e) {
      setResult({
        tone: "error",
        title: "Pemindaian gagal",
        detail: e instanceof Error ? e.message : "Silakan coba lagi.",
      });
    } finally {
      setBusy(false);
      setTimeout(() => {
        lockRef.current = false;
      }, 1500);
    }
  }, []);

  function submitManual(event: React.FormEvent) {
    event.preventDefault();
    const token = manual.trim();
    if (!token) return;
    setManual("");
    void handleToken(token);
  }

  return (
    <div className="flex flex-col gap-4 sm:gap-6">
      <div className="grid min-w-0 gap-4 xl:grid-cols-[minmax(0,1fr)_20rem] xl:gap-6">
        <div className="panel relative min-h-64 min-w-0 overflow-hidden sm:min-h-72">
          <QrScanner onToken={handleToken} disabled={busy} />
          {busy && (
            <div
              role="status"
              aria-live="polite"
              className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-3 bg-surface/80 backdrop-blur-xs transition-opacity duration-200"
            >
              <span className="h-9 w-9 animate-spin rounded-full border-3 border-line-strong border-t-navy" />
              <p className="text-[0.875rem] font-medium text-ink">
                Memproses presensi…
              </p>
            </div>
          )}
        </div>

        <div className="flex min-w-0 flex-col gap-4 sm:gap-5">
          <section className="flex flex-col gap-3">
            <h2 className="text-[1rem] font-semibold tracking-tight text-ink">
              Hasil
            </h2>

            {busy ? (
              <div
                role="status"
                aria-live="polite"
                className="flex items-center gap-3 rounded-xl border border-line bg-ivory px-4 py-4"
              >
                <span className="h-5 w-5 shrink-0 animate-spin rounded-full border-2 border-line-strong border-t-navy" />
                <div>
                  <p className="text-[0.875rem] font-semibold text-navy">
                    Memverifikasi kode QR…
                  </p>
                  <p className="mt-0.5 text-[0.75rem] text-ink-muted">
                    Mohon tunggu sebentar.
                  </p>
                </div>
              </div>
            ) : result ? (
              <div
                role="status"
                aria-live="polite"
                className={`rounded-xl border px-4 py-4 ${
                  result.tone === "ok"
                    ? "border-hadir-line bg-hadir-soft"
                    : result.tone === "warn"
                      ? "border-izin-line bg-izin-soft"
                      : "border-alfa-line bg-alfa-soft"
                }`}
              >
                <p
                  className={`text-[0.9375rem] font-semibold ${
                    result.tone === "ok"
                      ? "text-hadir"
                      : result.tone === "warn"
                        ? "text-izin"
                        : "text-alfa"
                  }`}
                >
                  {result.title}
                </p>
                <p className="mt-1 text-[0.8125rem] leading-relaxed text-ink-muted">
                  {result.detail}
                </p>
              </div>
            ) : (
              <p className="rounded-xl border border-dashed border-line-strong px-4 py-4 text-center text-[0.8125rem] leading-relaxed text-ink-faint sm:py-6">
                Arahkan kamera ke kode QR panitia.
              </p>
            )}
          </section>

          <form onSubmit={submitManual} className="flex flex-col gap-2">
            <label className="label" htmlFor="manual-token">
              Atau ketik kode
            </label>
            <input
              className="field font-mono text-[0.8125rem]"
              id="manual-token"
              value={manual}
              onChange={(e) => setManual(e.target.value)}
              placeholder="Tempel isi kode QR"
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
            />
            <button className="btn btn-outline h-11 w-full sm:w-auto" type="submit" disabled={busy || !manual.trim()}>
              Catat presensi
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

function formatClock(value: string | null): string {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Jakarta",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(date);
}
