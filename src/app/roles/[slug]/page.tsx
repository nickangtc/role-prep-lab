import Link from "next/link";
import { notFound } from "next/navigation";
import { AskAiPanel } from "@/components/ask-ai-panel";
import { getRoleBySlug } from "@/lib/roles";

export default async function RolePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const role = getRoleBySlug(slug);

  if (!role) notFound();

  return (
    <main className="min-h-screen px-6 py-8 md:px-10">
      <div className="mx-auto max-w-7xl space-y-6">
        <Link href="/" className="text-sm text-zinc-500 transition hover:text-zinc-900">
          ← Back to roles
        </Link>

        <section className="rounded-[2rem] border border-black/10 bg-white p-8 shadow-sm md:p-10">
          <div className="grid gap-8 lg:grid-cols-[1.4fr_0.8fr]">
            <div className="space-y-5">
              <div className="inline-flex rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium uppercase tracking-wide text-zinc-600">
                {role.company}
              </div>
              <div>
                <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">{role.title}</h1>
                {role.location ? <p className="mt-2 text-sm text-zinc-500">{role.location}</p> : null}
              </div>
              <p className="max-w-3xl text-lg leading-8 text-zinc-600">{role.summary}</p>
              <div className="flex flex-wrap gap-2">
                {role.themes.map((theme) => (
                  <span key={theme} className="rounded-full bg-[#f6f3ee] px-3 py-1 text-xs text-zinc-700">
                    {theme}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-[1.5rem] bg-[#f6f3ee] p-5">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-500">Scorecard</h2>
              <div className="mt-4 space-y-4 text-sm leading-7 text-zinc-700">
                <div>
                  <div className="font-medium text-zinc-950">Mission</div>
                  <p>{role.scorecard.mission}</p>
                </div>
                <div>
                  <div className="font-medium text-zinc-950">Actual work</div>
                  <p>{role.scorecard.work}</p>
                </div>
                <div>
                  <div className="font-medium text-zinc-950">Interview style</div>
                  <p>{role.scorecard.interviewStyle}</p>
                </div>
                <div>
                  <div className="font-medium text-zinc-950">Your edge</div>
                  <p>{role.scorecard.edge}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
          <div className="space-y-6">
            <section className="rounded-[2rem] border border-black/10 bg-white p-8 shadow-sm">
              <h2 className="text-2xl font-semibold tracking-tight">Curriculum</h2>
              <div className="mt-6 space-y-6">
                {role.curriculum.map((module) => (
                  <div key={module.id} className="rounded-[1.5rem] bg-[#f6f3ee] p-5">
                    <h3 className="text-lg font-semibold text-zinc-950">{module.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-zinc-600">{module.whyItMatters}</p>
                    <div className="mt-4 grid gap-4 lg:grid-cols-2">
                      <div>
                        <div className="text-xs font-semibold uppercase tracking-wide text-zinc-500">Outcomes</div>
                        <ul className="mt-2 space-y-2 text-sm text-zinc-700">
                          {module.outcomes.map((item) => (
                            <li key={item}>• {item}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="space-y-4">
                        {module.lessons.map((lesson) => (
                          <div key={lesson.title}>
                            <div className="text-sm font-medium text-zinc-950">{lesson.title}</div>
                            <p className="mt-1 text-sm leading-7 text-zinc-600">{lesson.summary}</p>
                            <ul className="mt-2 space-y-1 text-sm text-zinc-700">
                              {lesson.bullets.map((bullet) => (
                                <li key={bullet}>- {bullet}</li>
                              ))}
                            </ul>
                            {lesson.drills?.length ? (
                              <div className="mt-2 rounded-2xl bg-white p-3 text-sm text-zinc-700">
                                <div className="mb-1 font-medium text-zinc-950">Drills</div>
                                {lesson.drills.map((drill) => (
                                  <div key={drill}>• {drill}</div>
                                ))}
                              </div>
                            ) : null}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-[2rem] border border-black/10 bg-white p-8 shadow-sm">
              <h2 className="text-2xl font-semibold tracking-tight">Interview bank</h2>
              <div className="mt-6 space-y-4">
                {role.interviewBank.map((question) => (
                  <div key={question.id} className="rounded-[1.5rem] bg-[#f6f3ee] p-5">
                    <h3 className="text-lg font-medium text-zinc-950">{question.prompt}</h3>
                    <p className="mt-2 text-sm leading-7 text-zinc-600">{question.intent}</p>
                    <div className="mt-3 text-xs font-semibold uppercase tracking-wide text-zinc-500">
                      Strong answer shape
                    </div>
                    <ul className="mt-2 space-y-1 text-sm text-zinc-700">
                      {question.strongAnswerShape.map((item) => (
                        <li key={item}>- {item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="space-y-6">
            <AskAiPanel roleSlug={role.slug} section="curriculum" contextTitle={role.title} />

            <section className="rounded-[2rem] border border-black/10 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold">Company notes</h2>
              <div className="mt-4 space-y-4">
                {role.companyNotes.map((note) => (
                  <div key={note.title} className="rounded-[1.5rem] bg-[#f6f3ee] p-4">
                    <h3 className="text-sm font-semibold uppercase tracking-wide text-zinc-500">{note.title}</h3>
                    <div className="mt-2 space-y-2 text-sm leading-7 text-zinc-700">
                      {note.body.map((line) => (
                        <p key={line}>• {line}</p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-[2rem] border border-black/10 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold">3-day prep plan</h2>
              <div className="mt-4 space-y-4">
                {role.prepPlan.map((day) => (
                  <div key={day.day} className="rounded-[1.5rem] bg-[#f6f3ee] p-4">
                    <div className="text-sm font-semibold text-zinc-950">{day.day}</div>
                    <div className="text-sm text-zinc-600">{day.focus}</div>
                    <ul className="mt-2 space-y-1 text-sm text-zinc-700">
                      {day.tasks.map((task) => (
                        <li key={task}>- {task}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  );
}
