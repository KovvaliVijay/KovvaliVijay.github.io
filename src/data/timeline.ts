export interface TimelineEntry {
  title: string;
  institution: string;
  location?: string;
  dateRange: string;
  detail?: string;
  url?: string;
}

export const timelineEntries: TimelineEntry[] = [
  {
    title: "B.Tech Computer Science & Engineering",
    institution: "Lovely Professional University",
    location: "Punjab",
    dateRange: "Aug 2024 – Present",
    detail: "CGPA 7.22",
  },
  {
    title: "UI/UX Design & Prototyping for Web and Mobile Applications",
    institution: "Training Program",
    dateRange: "Jun – Jul 2026",
    detail: "Applied on the OneGo project",
  },
  {
    title: "Intermediate",
    institution: "Sri Chaitanya Jr Kalasala",
    location: "Hyderabad",
    dateRange: "May 2022 – Mar 2024",
    detail: "82.8%",
  },
  {
    title: "Matriculation",
    institution: "Sri Chaitanya Techno School",
    location: "Hyderabad",
    dateRange: "Jun 2021 – May 2022",
    detail: "CGPA 8.5",
  },
];
