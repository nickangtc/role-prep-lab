import { RolePacket } from "@/lib/types";
import { openAiRole } from "@/seed/openai-role";
import { sierraRole } from "@/seed/sierra-role";

const roles: RolePacket[] = [openAiRole, sierraRole];

export function getRoles(): RolePacket[] {
  return roles;
}

export function getRoleBySlug(slug: string): RolePacket | undefined {
  return roles.find((role) => role.slug === slug);
}

export function buildRoleContext(role: RolePacket, section?: string) {
  const base = [
    `Company: ${role.company}`,
    `Role: ${role.title}`,
    `Summary: ${role.summary}`,
    `Themes: ${role.themes.join(", ")}`,
    `Fit hypothesis: ${role.fit}`,
  ];

  if (section === "curriculum") {
    base.push(
      "Curriculum:",
      ...role.curriculum.flatMap((module) => [
        `Module: ${module.title}`,
        `Why it matters: ${module.whyItMatters}`,
        ...module.lessons.flatMap((lesson) => [
          `Lesson: ${lesson.title}`,
          lesson.summary,
          ...lesson.bullets.map((bullet) => `- ${bullet}`),
        ]),
      ]),
    );
  }

  if (section === "interview-bank") {
    base.push(
      "Interview bank:",
      ...role.interviewBank.flatMap((question) => [
        `Question: ${question.prompt}`,
        `Intent: ${question.intent}`,
        ...question.strongAnswerShape.map((item) => `- ${item}`),
      ]),
    );
  }

  if (section === "company-notes") {
    base.push(
      "Company notes:",
      ...role.companyNotes.flatMap((note) => [
        note.title,
        ...note.body.map((line) => `- ${line}`),
      ]),
    );
  }

  if (section === "prep-plan") {
    base.push(
      "Prep plan:",
      ...role.prepPlan.flatMap((day) => [
        `${day.day}: ${day.focus}`,
        ...day.tasks.map((task) => `- ${task}`),
      ]),
    );
  }

  return base.join("\n");
}
