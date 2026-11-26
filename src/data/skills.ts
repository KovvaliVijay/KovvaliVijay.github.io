export interface SkillGroup {
  title: string;
  skills: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: "Languages & Tools",
    skills: ["Python", "C", "C++", "Java", "Git", "OpenAI API", "Gemini API"],
  },
  {
    title: "Frameworks & Design",
    skills: ["HTML & CSS", "Node.js", "React", "Figma", "Framer"],
  },
  {
    title: "Working Style",
    skills: [
      "Problem-solving",
      "Teamwork",
      "Leadership",
      "Time management",
      "Adaptability",
    ],
  },
];
