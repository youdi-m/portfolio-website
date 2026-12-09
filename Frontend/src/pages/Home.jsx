import ProjectCard from "../components/ProjectCard";
import { TeamForgeArt, AlexandriaArt, DsaArt } from "../components/ProjectArt";

const projects = [
  {
    title: "TeamForge",
    description: "Workforce management app for scheduling, tracking and reporting.",
    tags: ["React", ".NET", "SQL Server"],
    href: "",
    github: "https://github.com/youdi-m/WorkforceManagement",
    art: <TeamForgeArt />,
    underConstruction: true,
  },
  {
    title: "Alexandria",
    description: "Library system to manage books, members and loans, with search and overdue tracking.",
    tags: ["React", "Spring Boot", "PostgreSQL"],
    href: "",
    github: "https://github.com/youdi-m/Library",
    art: <AlexandriaArt />,
    underConstruction: true,
  },
  {
    title: "DSA Visualizer",
    description: "Step-by-step visualizations of sorting and graph algorithms with playback controls.",
    tags: ["React", "JavaScript"],
    href: "",
    github: "",
    art: <DsaArt />,
    underConstruction: true,
  },
];

export default function Home() {
  return (
    <main className="mx-auto max-w-6xl px-6">
      {/* introduction section */}
      <section id="hero" className="flex flex-col justify-center py-10 pt-40">
        <p className="mb-3 text-sm font-medium uppercase tracking-widest text-accent">
          Software Engineer
        </p>
        <h1 className="text-5xl font-bold tracking-tight text-text-h md:text-6xl">
          Hi, I'm Youssef Mehdi
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed">
          I build full-stack web apps with React, Angular, .NET, and Spring. I work on projects
          that I find are interesting to use or fun to make. I also have professional experience
          in systems administration.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href="#projects"
            className="rounded-lg bg-text-h px-5 py-2.5 text-sm font-medium text-bg transition hover:opacity-80"
          >
            View projects
          </a>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-border px-5 py-2.5 text-sm font-medium text-text-h transition hover:border-accent-border hover:text-accent"
          >
            Resume
          </a>
          <a
            href="#contact"
            className="rounded-lg border border-border px-5 py-2.5 text-sm font-medium text-text-h transition hover:border-accent-border hover:text-accent"
          >
            Contact me
          </a>
        </div>
      </section>

      {/* about me section */}
      <section id="about" className="py-10">
      <h2 className="text-3xl font-bold text-text-h">About me</h2>
      <div className="mt-4 max-w-2xl space-y-4 text-lg leading-relaxed">
        <p>
          I'm a software developer based in southern Ontario, with a B.Sc. in
          Computer Science from the University of Windsor and a Diploma in
          Electromechanical Engineering from St. Clair College. I started my career in
          IT, managing Windows and Linux Server environments while supporting various clients.
          I currently maintain numerous applications and SQL servers for our clients while
          building applications during my free time.
        </p>
        <p>
          I work with a few different stacks and I'm working on getting them deployed.
          The projects below, TeamForge, Alexandria, and a DSA
          visualizer, are where I practice building complete systems, from the
          database and API to the interface.
        </p>
        <p>
          Outside of web development, I enjoy learning circuit design and embedded
          software as well as some light game development. I'll keep adding new
          projects here as they're ready.
        </p>
        <p>Thanks for stopping by!</p>
      </div>
      </section>

      {/* projects section */}
      <section id="projects" className="py-10">
        <h2 className="text-3xl font-bold text-text-h">Projects</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      </section>

      {/* AI section */}
      <section id="AI" className="py-10">
        <h2 className="text-3xl font-bold text-text-h">My use of AI</h2>
        <div className="mt-4 max-w-2xl space-y-4 text-lg leading-relaxed">
          <p>
            I use AI to speed up coding and research, not to replace my own judgment.
            A capable software engineer understands how to design APIs and database schemas
            around their intended use cases, debug existing code, and maintain what they
            ship, not just generate new code.
          </p>
        </div>
      </section>

      {/* contact section */}
      <section id="contact" className="py-10">
        <h2 className="text-3xl font-bold text-text-h">Contact me</h2>
        <p className="mt-4 text-lg">
          <a
            href="mailto:mehdi.youssef97@gmail.com"
            className="text-accent hover:underline"
          >
            mehdi.youssef97@gmail.com
          </a>
        </p>
      </section>
    </main>
  );
}