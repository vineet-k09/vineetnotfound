export type Kind = "Platform" | "Desktop" | "CLI";
type M = { kind: Kind; big: string; sub: string; points: string[]; flow: string[] };
const m = (kind: Kind, big: string, sub: string, points: string, flow: string): M =>
  ({ kind, big, sub, points: points.split("|"), flow: flow.split("|") });

export const META: Record<string, M> = {
  "iConnect 2.0": m("Platform", "−35%", "redundant Vertex AI calls", "Node gateway kept separate from the FastAPI agent|OAuth 2.0 between services on Cloud Run|Caching skips repeat model calls", "Node gateway|OAuth 2.0|FastAPI agent|Redis|Vertex AI"),
  "SAC Commenting": m("Platform", "AI summaries", "inside SAP dashboards", "Reads dashboard context from SAC postMessage|Express APIs store the comments|Puppeteer takes snapshots automatically", "SAC|React widget|Express API|Vertex AI"),
  Endxiety: m("Platform", "Anonymous", "a space to talk it out", "Community feed with posts and likes|Accounts with hashed passwords and JWT|Chatbot page alongside the community", "React|Express API|MongoDB"),
  BiblioVerse: m("Platform", "Spark ALS", "collaborative filtering", "User interactions exported to HDFS|MapReduce and Hive process the data|Next.js shows personal picks", "MongoDB|HDFS|PySpark|Next.js"),
  SkillMatrix: m("Platform", "Two roles", "teachers build, students join", "Markdown, PDF and video lessons|One-click enrolment|Django backend with MySQL", "React|Django API|MySQL"),
  "DB Notes": m("Platform", "Notion, but mine", "daily tracking without manual linking", "Custom fields stored as JSONB|Sub-activities under each activity|Daily rows generated ahead of time", "Next.js|Prisma|PostgreSQL"),
  "Saarthi AI": m("Platform", "ಕನ್ನಡ + English", "government schemes by voice", "Hackathon team project|Scheme data from MyScheme and India.gov.in|Voice through ToughTongue AI", "Voice or text|ChatBase|Scheme match"),
  "GitHub Repo Curator": m("CLI", "Zero backend", "your token stays in your browser", "Filter by visibility, commits and docs|Bulk README and MIT licence|Web dashboard plus Python scripts", "Browser|GitHub REST API"),
  ViewBlk: m("CLI", "<2ms", "from an ~840KB Rust binary", "Friendly names for drives and partitions|Colour-coded usage bars|Names set in a TOML config", "/sys/block|config.toml|Terminal tree"),
  AirNotes: m("Desktop", "Hands to notes", "desktop and browser", "Finger count picks the note|Pinch and drag to set volume|Records sessions with live notation", "Webcam|MediaPipe|Finger rules|Synth"),
  Readit: m("Desktop", "<200ms", "cold boot", "Reloads when the file changes|KaTeX math and Mermaid diagrams|Opens .md files from your file manager", "File|Local server|Rendered view"),
  "Gmail Desktop Widget": m("Desktop", "30–50MB", "RAM, no browser to start", "SQLite cache opens instantly|Batch sync with the Gmail API|Schedule drafts to send later", "Gmail API|SQLite cache|PySide6 window"),
};
