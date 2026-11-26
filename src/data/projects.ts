export interface Project {
  docId: string;
  title: string;
  date: string;
  description: string;
  tech: string[];
  link: string;
  linkLabel: string;
}

export const projects: Project[] = [
  {
    docId: "DOC/01",
    title: "MarkPDF",
    date: "Sep 2026",
    description:
      "RAG-based document intelligence platform. Upload PDFs, ask questions. Hybrid retrieval (70\u00A0% vector + 30\u00A0% keyword) with reranking. \u201CVision Mark\u201D for visual/multimodal document analysis via object detection. \u201CAgentic Analyst\u201D mode for structured analytical answers. Document management\u00A0+\u00A0conversation history across sessions.",
    tech: [
      "Python",
      "FastAPI",
      "React",
      "PostgreSQL/pgvector",
      "Neo4j",
      "Gemini API",
      "Docker",
    ],
    link: "https://github.com/KovvaliVijay/MarkPDF",
    linkLabel: "View on GitHub",
  },
  {
    docId: "DOC/02",
    title: "OneGo",
    date: "Jul 2026",
    description:
      "All-in-one travel planning app: trip planning, accommodation, food, transport, budgeting, weather, emergency info in one place. Built from user research and competitor analysis through wireframes to a high-fidelity interactive prototype.",
    tech: ["Figma", "Google Forms", "UX Research"],
    link: "https://www.figma.com/",
    linkLabel: "View Prototype",
  },
  {
    docId: "DOC/03",
    title: "Tiki Topple",
    date: "Jun 2026",
    description:
      "Real-time multiplayer web game, 2\u20134\u00A0players, room-based matchmaking, Socket.IO-synced game state. Server-side logic for scoring, turn validation, winner calculation. Host/player room lifecycle management. Interface built with React\u00A0+\u00A0Framer Motion.",
    tech: [
      "React.js",
      "Node.js",
      "Express.js",
      "Socket.IO",
      "Framer Motion",
    ],
    link: "https://github.com/KovvaliVijay/tiki-topple-game",
    linkLabel: "View on GitHub",
  },
];
