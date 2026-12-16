import type { Metadata } from "next";
import Image from "next/image";
import { LoginForm } from "./login-form";

export const metadata: Metadata = {
  title: "Masuk · Presensi Panitia",
};

export default function LoginPage() {
  return (
    <div className="relative flex flex-1 items-center justify-center overflow-hidden bg-surface px-6 py-16">
      {/* Decorative Vistara Navakarya batik motifs */}
      <img
        src="/motif/motif4.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none fixed -top-16 -left-16 h-72 w-72 select-none opacity-[0.08]"
      />
      <img
        src="/motif/motif5.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none fixed -right-16 -bottom-16 h-72 w-72 select-none opacity-[0.08]"
      />

      <div className="relative z-10 w-full max-w-[22rem]">
        <div className="mb-8">
          <Image
            src="/assets/season4/gowpaths4.png"
            alt="Growpath Season 4"
            width={44}
            height={54}
            priority
            className="mb-4"
          />
          <h1 className="text-2xl font-bold tracking-tight text-[#2b4869]">
            Presensi Panitia
          </h1>
          <p className="mt-1.5 text-[0.875rem] leading-relaxed text-ink-muted">
            Masuk untuk mencatat dan memantau presensi panitia.
          </p>
        </div>

        <div className="panel overflow-hidden">
          <img
            src="/motif/line-batik - 1.svg"
            alt=""
            aria-hidden="true"
            className="pointer-events-none h-2.5 w-full select-none object-cover opacity-35"
          />
          <div className="p-6">
            <LoginForm />
          </div>
        </div>
      </div>
    </div>
  );
}
