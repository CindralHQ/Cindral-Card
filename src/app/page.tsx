import Image from "next/image";
import { GrainyBackground } from "@/components/grainy-background";
import { LeadForm } from "@/components/lead-form";

export default function Home() {
  return (
    <main className="relative min-h-dvh overflow-hidden bg-slate-100 text-slate-950">
      <GrainyBackground />
      <div className="pointer-events-none fixed inset-0 z-[1] bg-white/10" />

      <section className="relative z-10 mx-auto flex min-h-dvh w-full max-w-6xl flex-col px-5 py-8 sm:px-8 lg:px-10">
        <div className="flex justify-center">
          <Image
            src="/cindral-logo.png"
            alt="Cindral"
            width={112}
            height={112}
            priority
            className="h-24 w-24 object-contain brightness-0 invert drop-shadow-[0_16px_30px_rgba(15,23,42,0.16)] sm:h-28 sm:w-28"
          />
        </div>

        <div className="grid flex-1 items-center gap-10 py-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div className="max-w-xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.28em] text-white/85 drop-shadow-sm">
              Connect with Cindral
            </p>
            <h1 className="max-w-lg text-4xl font-semibold leading-tight text-white drop-shadow-sm sm:text-5xl">
              Share your details with our team.
            </h1>
            <p className="mt-5 max-w-md text-base leading-7 text-white/82 drop-shadow-sm sm:text-lg">
              Add your contact preferences and context from our conversation.
              We will route it to the right person and follow up on your
              preferred channel.
            </p>
          </div>

          <LeadForm />
        </div>
      </section>
    </main>
  );
}
