export type RolePacket = {
  slug: string;
  company: string;
  title: string;
  location?: string;
  summary: string;
  themes: string[];
  fit: string;
  scorecard: {
    mission: string;
    work: string;
    interviewStyle: string;
    edge: string;
  };
  curriculum: CurriculumModule[];
  interviewBank: InterviewQuestion[];
  companyNotes: NoteBlock[];
  prepPlan: PrepPlanDay[];
};

export type CurriculumModule = {
  id: string;
  title: string;
  whyItMatters: string;
  outcomes: string[];
  lessons: Lesson[];
};

export type Lesson = {
  title: string;
  summary: string;
  bullets: string[];
  drills?: string[];
};

export type InterviewQuestion = {
  id: string;
  prompt: string;
  intent: string;
  strongAnswerShape: string[];
};

export type NoteBlock = {
  title: string;
  body: string[];
};

export type PrepPlanDay = {
  day: string;
  focus: string;
  tasks: string[];
};

export type AskAiRequest = {
  roleSlug: string;
  section: string;
  contextTitle?: string;
  question: string;
  model: string;
};
