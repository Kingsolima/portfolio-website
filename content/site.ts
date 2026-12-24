/**
 * ALL site content lives here. Replace every `[PLACEHOLDER …]` string,
 * trim or extend the arrays, and the site updates everywhere.
 *
 * Blog posts live separately as MDX files in `content/blog/`.
 * Projects live separately as MDX files in `content/projects/`; their
 * frontmatter feeds the index cards and the page headers.
 * The resume PDF is `public/Omar_Soliman_Software_Engineering_Resume.pdf`.
 * `npm run resume` overwrites it from `resume/resume.tex`, which is older.
 * The hologram portrait (optional) lives at `public/portrait.png`.
 */

export type Experience = {
  company: string;
  role: string;
  /** Free text, e.g. "Jun 2024" */
  start: string;
  /** Free text, or null for "Present". */
  end: string | null;
  location?: string;
  bullets: string[];
  tags?: string[];
};

export type SkillGroup = {
  group: string;
  items: string[];
};

export type Education = {
  school: string;
  degree: string;
  years: string;
  notes?: string;
};

export type SocialKind =
  | "github"
  | "linkedin"
  | "x"
  | "instagram"
  | "email"
  | "link";

export type Social = {
  kind: SocialKind;
  label: string;
  /** Shown as the secondary line, e.g. "@handle" or an email address. */
  handle: string;
  url: string;
};

export type Hobby = {
  name: string;
  blurb: string;
};

/** The bounty-puck hologram in the hero. */
export type Hologram = {
  /**
   * Transparent-background cutout PNG under /public, e.g. "/portrait.png".
   * Head and shoulders, front-lit, background removed. Swap the file and
   * the hologram updates; nothing else needs to change. null renders an
   * armored-bust placeholder in the CSS fallback.
   */
  portrait: string | null;
  /** True while the image is the stock placeholder; shows a small credit line. */
  portraitIsPlaceholder: boolean;
  /** Attribution for the placeholder image. Ignored once portraitIsPlaceholder is false. */
  portraitCredit?: string;
  /** Word shown in Aurebesh above the bust. Screen readers get the Latin text. */
  wanted: string;
  /** Red neon figure below the bust. */
  bounty: { amount: string; unit: string };
};

/** One typed command and the lines it prints. */
export type TerminalCommand = {
  cmd: string;
  output: string[];
};

export type Terminal = {
  user: string;
  host: string;
  /** Typed in order on page load. Commands type at human speed, output lands faster. */
  session: TerminalCommand[];
};

export const site = {
  /** Used for <title>, OG tags and the canonical URL. Must match the live domain. */
  url: "https://omarsol.dev",
  name: "Omar Soliman",
  /** Short mono identifier shown in the nav. */
  handle: "OMAR.SOLIMAN",
  role: "AI & Software Engineer",
  /** Nav status pill. */
  status: "Seeking Summer 2027 internships",
  location: "London, Ontario",
  /** <meta description>. Keep under ~160 characters. */
  description:
    "Portfolio of Omar Soliman, a computer science student at Western University who builds AI and data pipelines that survive real data.",

  hologram: {
    /** Transparent cutout; swap the file to change the hologram. */
    portrait: "/portrait.png" as string | null,
    portraitIsPlaceholder: false,
    wanted: "WANTED",
    bounty: { amount: "20,000", unit: "credits" },
  } satisfies Hologram,

  terminal: {
    user: "omar",
    host: "razor-crest",
    session: [
      {
        cmd: "whoami",
        output: [
          "Omar Soliman",
          "B.Sc. Computer Science, Western University, Class of 2028",
          "Sector: London, Ontario",
        ],
      },
      {
        cmd: "cat status.txt",
        output: [
          "STATUS: Seeking Summer 2027 software engineering internships",
          "Open to: on-site, hybrid, remote",
          "Available: May 2027",
        ],
      },
      {
        cmd: "cat about.txt",
        output: [
          "I build data and AI pipelines that keep running unattended.",
          "I care more about a number being right than about it being high.",
          "This is the Way. It is also roughly my code review policy.",
        ],
      },
      {
        cmd: "ls skills/",
        output: ["python/  sql/  fastapi/  postgres/  gcp/  terraform/"],
      },
      {
        cmd: "./contact.sh",
        output: ["Comms channels open at /socials", "Resume at /resume"],
      },
    ],
  } satisfies Terminal,

  about: [
    "I like the unglamorous half of AI work: the ingestion, the queues, the retries. Most of what I build ends in a model call, but the part that decides whether it works is everything before it: backfilling 280k procurement records through a rate limited job queue, checkpointing extracted document text so a failed embedding run resumes instead of starting over, grouping raw solar telemetry into events an operator can actually act on. If it cannot survive being run unattended at 3am, it is a demo, not a system.",
    "The work I am proudest of is a number I made worse. A classifier of mine hit 0.91 ROC-AUC, which felt great until I traced it to study overlap across splits and test set exposure during feature selection. Rebuilt with cohort grouped cross validation and fold specific selection, it reported 0.64. That is the honest number, and finding it taught me more than the first one would have. I would rather ship something defensible than something impressive.",
    "The Mandalorian thing is about craft, not cosplay. A covert of people who are very good at one narrow trade, who maintain their own gear, who take a creed seriously enough to be inconvenienced by it. Beskar gets reforged, never thrown out. That is a fair description of how I feel about a codebase you intend to keep.",
  ],

  hobbies: [
    {
      name: "Soccer & basketball",
      blurb:
        "Pickup games of whichever one I can find. The best way I know to get away from the keyboard.",
    },
    {
      name: "Archery",
      blurb:
        "Slow, precise, and completely unforgiving of a rushed release. The closest thing I have to meditation.",
    },
    {
      name: "Reading",
      blurb: "Books, mostly on paper. A good one will cost me a night of sleep.",
    },
    {
      name: "Building & learning AI/ML",
      blurb:
        "Side projects for the fun of it, plus a steady habit of reading papers and trying new models to see what actually holds up.",
    },
  ] satisfies Hobby[],

  experience: [
    {
      company: "Gestalt Communications",
      role: "Software Engineer Intern",
      start: "Jul 2026",
      end: null,
      location: "Oakville, Ontario",
      bullets: [
        "Built an automated procurement pipeline processing 280K+ UN contract records with zero storage failures, using semantic retrieval to eliminate 95% of candidate LLM scoring calls.",
        "Designed a PostgreSQL-backed job queue with non-blocking task acquisition, automatic crash recovery, and idempotent retries, removing the need for an external message broker.",
        "Parallelized data collection across 25 Terraform-managed VMs based on measured per-IP rate limits, reducing backfill time from a projected 41.5 hours to 12.5 hours.",
        "Deployed seven Cloud Run jobs from a single Docker image using Terraform, with GitHub Actions CI running 450+ tests, static analysis, and database integration tests on every push.",
      ],
      tags: ["Python", "PostgreSQL", "pgvector", "GCP", "Terraform", "Docker"],
    },
    {
      company: "Swish Solar",
      role: "Software Engineer Intern",
      start: "Sep 2025",
      end: "May 2026",
      location: "Waterloo, Ontario",
      bullets: [
        "Engineered an end-to-end Python ETL pipeline as the sole engineer for a 378 kW solar plant, generating 33 KPIs, interactive dashboards, and monthly PDF reports in 7 seconds after warm-up.",
        "Built schema-tolerant ingestion that auto-converts units, normalizes timestamps, and infers sampling intervals.",
        "Accelerated outage detection by at least 20× over a row-by-row baseline, correcting reported uptime from 100% to 97.6% and resolving a calculation error that overstated energy production by 3×.",
      ],
      tags: ["Python", "pandas", "ETL"],
    },
  ] satisfies Experience[],

  resume: {
    /** Path under /public. The filename is what visitors download. */
    pdf: "/Omar_Soliman_Software_Engineering_Resume.pdf",
    summary:
      "Computer science student at Western University and software engineer intern at Gestalt Communications. I build the systems behind AI features: pipelines that pull in and process data, job queues that recover when things fail, and the cloud setup and tests that keep it all running. Looking for a Summer 2027 software engineering internship.",
    skills: [
      {
        group: "Languages",
        items: [
          "Python",
          "TypeScript",
          "JavaScript",
          "SQL",
          "Java",
          "C++",
          "Bash",
        ],
      },
      {
        group: "Libraries & Frameworks",
        items: [
          "React",
          "Node.js",
          "Express",
          "FastAPI",
          "REST APIs",
          "Pydantic",
          "asyncio",
          "pandas",
        ],
      },
      {
        group: "Tools",
        items: [
          "PostgreSQL",
          "MySQL",
          "SQLite",
          "Firestore",
          "Supabase",
          "pgvector",
          "Redis",
          "GCP",
          "AWS",
          "Firebase",
          "Docker",
          "Terraform",
          "GitHub Actions",
          "Git",
          "Linux",
          "pytest",
          "mypy",
          "Ruff",
        ],
      },
      {
        group: "AI/ML",
        items: [
          "PyTorch",
          "scikit-learn",
          "Claude API",
          "MCP",
          "embeddings",
          "vector search",
          "Claude Code",
        ],
      },
    ] satisfies SkillGroup[],
    education: [
      {
        school: "Western University, London, Ontario",
        degree: "B.Sc. Computer Science",
        years: "2024 to 2028 (expected)",
        notes:
          "Dean's Honour List. Relevant coursework: Data Structures & Algorithms, Object-Oriented Design, Databases, Operating Systems.",
      },
    ] satisfies Education[],
    certifications: [] as string[],
  },

  socials: [
    {
      kind: "github",
      label: "GitHub",
      handle: "@KingSolima",
      url: "https://github.com/KingSolima",
    },
    {
      kind: "linkedin",
      label: "LinkedIn",
      handle: "/in/omar-soliman-662939283",
      url: "https://www.linkedin.com/in/omar-soliman-662939283/",
    },
    {
      kind: "email",
      label: "Email",
      handle: "osolima6@uwo.ca",
      url: "mailto:osolima6@uwo.ca",
    },
  ] satisfies Social[],
} as const;

export type Site = typeof site;
