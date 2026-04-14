import Link from "next/link";
import { ArrowRight, Brain, BriefcaseBusiness, Sparkles } from "lucide-react";
import { getRoles } from "@/lib/roles";

export default function Home() {
  const roles = getRoles();

  return (
    <main className="min-h-screen px-6 py-10 md:px-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-10">
        <section className="rounded-[2rem] border border-black/10 bg-white px-8 py-10 shadow-sm md:px-10 md:py-12">
          <div className="flex max-w-3xl flex-col gap-6">
            <div className="inline-flex w-fit items-center gap-2 rounded-full bg-zinc-100 px-3 py-1 text-sm text-zinc-700">
              <Sparkles className="h-4 w-4" />
              role-prep-lab
            </div>
            <div className="space-y-4">
              <h1 className="text-4xl font-semibold tracking-tight text-zinc-950 md:text-6xl">
                Serious prep for ambitious technical roles.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-zinc-600 md:text-xl">
                A focused interview prep workspace with role packets, curriculum,
                interview banks, company notes, and context-aware Ask AI.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 text-sm text-zinc-700">
              <div className="rounded-full bg-[#f6f3ee] px-4 py-2">Minimal, high-signal curriculum</div>
              <div className="rounded-full bg-[#f6f3ee] px-4 py-2">Server-side OpenAI integration</div>
              <div className="rounded-full bg-[#f6f3ee] px-4 py-2">Easy to add more roles</div>
            </div>
          </div>
        </section>

        <section className="grid gap-5 md:grid-cols-2">
          {roles.map((role) => (
            <Link
              key={role.slug}
              href={`/roles/${role.slug}`}
              className="group rounded-[2rem] border border-black/10 bg-white p-7 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-2 rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium uppercase tracking-wide text-zinc-600">
                    <BriefcaseBusiness className="h-3.5 w-3.5" />
                    {role.company}
                  </div>
                  <div>
                    <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">
                      {role.title}
                    </h2>
                    {role.location ? (
                      <p className="mt-1 text-sm text-zinc-500">{role.location}</p>
                    ) : null}
                  </div>
                </div>
                <ArrowRight className="h-5 w-5 text-zinc-400 transition group-hover:translate-x-0.5 group-hover:text-zinc-900" />
              </div>
              <p className="mt-5 text-base leading-7 text-zinc-600">{role.summary}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {role.themes.map((theme) => (
                  <span key={theme} className="rounded-full bg-[#f6f3ee] px-3 py-1 text-xs text-zinc-700">
                    {theme}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </section>

        <section className="grid gap-5 md:grid-cols-3">
          {[
            {
              title: "Role packets",
              copy: "Each role has a clear point of view, fit hypothesis, scorecard, and prep plan.",
              icon: Brain,
            },
            {
              title: "Interview bank",
              copy: "Question prompts are paired with what the interviewer is really testing and how to shape a strong answer.",
              icon: BriefcaseBusiness,
            },
            {
              title: "Ask AI",
              copy: "Use the current role context to ask what to study next, how to answer, or how to position your background.",
              icon: Sparkles,
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="rounded-[2rem] border border-black/10 bg-white p-6 shadow-sm">
                <Icon className="mb-4 h-5 w-5 text-zinc-700" />
                <h3 className="text-lg font-semibold text-zinc-950">{item.title}</h3>
                <p className="mt-2 text-sm leading-7 text-zinc-600">{item.copy}</p>
              </div>
            );
          })}
        </section>
      </div>
    </main>
  );
}
