import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Code2,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from "lucide-react";
import profilePhoto from "@/assets/yashaswini-passport.png.asset.json";
import { ContactForm } from "@/components/contact-form";
import {
  ABOUT_FACTS,
  CERTIFICATIONS,
  CONTACT_LINKS,
  EDUCATION,
  EXPERIENCE,
  NAV_LINKS,
  PROJECTS,
  SKILLS,
} from "@/data/portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Yashaswini Veeranki | Developer Portfolio" },
      {
        name: "description",
        content:
          "Yashaswini Veeranki — Python Full Stack Developer portfolio featuring internship experience, IoT research, academic projects, and education.",
      },
      { property: "og:title", content: "Yashaswini Veeranki | Developer Portfolio" },
      {
        property: "og:description",
        content:
          "Yashaswini Veeranki — Python Full Stack Developer portfolio featuring internship experience, IoT research, academic projects, and education.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: profilePhoto.url },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: profilePhoto.url },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-20 border-b border-border bg-card/90 backdrop-blur-md">
        <div className="mx-auto flex h-18 w-[min(1100px,90%)] items-center justify-between gap-4">
          <a href="#home" className="font-display text-xl font-extrabold tracking-tight">
            YASHASWINI<span className="text-primary">.</span>
          </a>
          <nav
            aria-label="Primary"
            className="flex items-center gap-4 overflow-x-auto text-sm text-muted-foreground sm:gap-6"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="whitespace-nowrap transition-colors hover:text-primary"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main id="home">
        <section className="hero-surface relative isolate overflow-hidden border-b border-border">
          <div className="hero-grid absolute inset-0 -z-20" aria-hidden="true" />
          <div
            className="hero-glow absolute -top-28 right-[8%] -z-10 h-80 w-80 rounded-full"
            aria-hidden="true"
          />

          <div className="mx-auto w-[min(1100px,90%)] py-14 sm:py-16 lg:py-20">
            <div className="grid items-center gap-14 md:grid-cols-[1.08fr_0.92fr] md:gap-10 lg:gap-14">
              <div className="hero-enter">
                <div className="inline-flex items-center gap-2.5 rounded-full border border-primary/20 bg-card/80 px-3.5 py-2 text-xs font-bold text-foreground shadow-sm backdrop-blur-sm">
                  <span className="relative flex h-2 w-2" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-40" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                  </span>
                  Open to software development opportunities
                </div>

                <p className="mt-7 text-xs font-extrabold tracking-[0.2em] text-primary uppercase">
                  Python Full Stack Developer
                </p>
                <h1 className="mt-3 text-[clamp(3.5rem,7.2vw,6.8rem)] leading-[0.94] font-extrabold tracking-[-0.045em]">
                  Hi, I&apos;m
                  <span className="block text-primary">Yashaswini</span>
                  <span className="block">Veeranki.</span>
                </h1>
                <p className="mt-7 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                  I build practical digital experiences with Python and modern web technologies,
                  backed by hands-on full stack development and IoT research experience.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href="#projects"
                    className="group inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3.5 text-sm font-bold text-primary-foreground shadow-lg shadow-primary/20 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-primary/25"
                  >
                    Explore my work
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 rounded-xl border border-border bg-card/80 px-5 py-3.5 text-sm font-bold text-foreground shadow-sm backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    Let&apos;s talk
                  </a>
                </div>
              </div>

              <div className="hero-enter hero-enter-delay relative mx-auto w-full max-w-[340px] md:mx-0 md:justify-self-end lg:max-w-[370px]">
                <div
                  className="absolute -inset-4 -z-10 rotate-3 rounded-[2.5rem] bg-primary/10"
                  aria-hidden="true"
                />
                <div
                  className="absolute -inset-4 -z-20 -rotate-3 rounded-[2.5rem] border border-primary/15"
                  aria-hidden="true"
                />

                <aside className="overflow-hidden rounded-[2rem] border border-border bg-card p-3 shadow-2xl shadow-primary/15">
                  <div className="flex items-center justify-between px-3 pt-1 pb-3">
                    <span className="text-[10px] font-extrabold tracking-[0.2em] text-muted-foreground uppercase">
                      Developer profile
                    </span>
                    <div className="flex gap-1.5" aria-hidden="true">
                      <span className="h-2 w-2 rounded-full bg-primary/20" />
                      <span className="h-2 w-2 rounded-full bg-primary/40" />
                      <span className="h-2 w-2 rounded-full bg-primary" />
                    </div>
                  </div>
                  <img
                    src={profilePhoto.url}
                    alt="Yashaswini Veeranki, Python Full Stack Developer"
                    width={350}
                    height={450}
                    fetchPriority="high"
                    className="aspect-[35/45] w-full rounded-[1.4rem] bg-cobalt-soft object-cover object-top"
                  />
                  <div className="flex items-center justify-between gap-4 px-3 pt-4 pb-2">
                    <div>
                      <h2 className="text-xl font-bold tracking-tight">Python Full Stack</h2>
                      <p className="mt-1 text-sm text-muted-foreground">Developer · CSE (IoT)</p>
                    </div>
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-cobalt-soft text-primary">
                      <Code2 className="h-5 w-5" aria-hidden="true" />
                    </span>
                  </div>
                </aside>

                <div className="hero-float absolute top-16 -left-5 flex items-center gap-3 rounded-2xl border border-border bg-card/95 p-3.5 shadow-xl shadow-primary/10 backdrop-blur-md sm:-left-10">
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-cobalt-soft text-primary">
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-extrabold text-foreground">Open to work</p>
                    <p className="mt-0.5 text-[11px] text-muted-foreground">
                      Entry-level opportunities
                    </p>
                  </div>
                </div>

                <div className="hero-float-delay absolute -right-3 -bottom-5 rounded-2xl border border-border bg-card/95 px-4 py-3 shadow-xl shadow-primary/10 backdrop-blur-md sm:-right-7">
                  <p className="text-[10px] font-extrabold tracking-[0.16em] text-primary uppercase">
                    Core stack
                  </p>
                  <p className="mt-1 text-xs font-bold text-foreground">Python · React · Node.js</p>
                </div>
              </div>
            </div>

            <div className="mt-16 flex flex-col gap-5 border-t border-border/80 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <a
                href="#about"
                className="group inline-flex items-center gap-3 text-xs font-extrabold tracking-[0.14em] text-muted-foreground uppercase transition-colors hover:text-primary"
              >
                <span className="grid h-9 w-9 place-items-center rounded-full border border-border bg-card transition-colors group-hover:border-primary/40">
                  <ArrowDown
                    className="h-4 w-4 transition-transform group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </span>
                Scroll to discover
              </a>
              <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-2">
                  <GraduationCap className="h-4 w-4 text-primary" aria-hidden="true" />
                  2025 CSE Graduate
                </span>
                <span className="inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-primary" aria-hidden="true" />
                  Telangana, India
                </span>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="py-16 md:py-20">
          <div className="mx-auto w-[min(1100px,90%)]">
            <p className="text-xs font-extrabold tracking-[0.18em] text-primary uppercase">About</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              A little about me
            </h2>
            <div className="mt-7 grid gap-6 md:grid-cols-[1.2fr_0.8fr]">
              <div className="rounded-2xl border border-border bg-card p-6 sm:p-7">
                <p className="leading-relaxed text-muted-foreground">
                  I&apos;m an engineering graduate with a foundation in IoT and software
                  development. My experience includes developing full-stack web applications during
                  an internship, contributing to IoT research, and building academic projects
                  involving machine learning, image recognition, and virtual reality. I enjoy
                  learning new technologies and applying technical knowledge to real-world problems.
                  I&apos;m currently looking to grow in a software development role, with a
                  particular interest in Python full stack development.
                </p>
              </div>
              <div className="grid gap-3">
                {ABOUT_FACTS.map((fact) => (
                  <div key={fact.label} className="rounded-xl bg-muted px-4 py-3.5">
                    <span className="block text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
                      {fact.label}
                    </span>
                    <strong className="mt-0.5 block text-sm font-bold text-foreground">
                      {fact.value}
                    </strong>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="bg-band py-16 md:py-20">
          <div className="mx-auto w-[min(1100px,90%)]">
            <p className="text-xs font-extrabold tracking-[0.18em] text-primary uppercase">
              Toolkit
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Technical skills</h2>
            <p className="mt-2 max-w-2xl text-muted-foreground">
              Technologies and tools listed in my resume.
            </p>
            <div className="mt-7 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
              {SKILLS.map((skill) => (
                <div key={skill.name} className="rounded-xl border border-border bg-card p-5">
                  <strong className="block text-base font-bold text-foreground">
                    {skill.name}
                  </strong>
                  <span className="mt-1 block text-sm text-muted-foreground">{skill.detail}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="py-16 md:py-20">
          <div className="mx-auto w-[min(1100px,90%)]">
            <p className="text-xs font-extrabold tracking-[0.18em] text-primary uppercase">
              Experience
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              Internship &amp; research
            </h2>
            <div className="mt-7 grid gap-4">
              {EXPERIENCE.map((item) => (
                <article
                  key={item.role}
                  className="grid gap-2 rounded-2xl border border-border bg-card p-6 md:grid-cols-[180px_1fr] md:gap-6"
                >
                  <div className="text-sm font-extrabold text-primary">{item.period}</div>
                  <div>
                    <h3 className="text-lg font-bold text-foreground">{item.role}</h3>
                    <p className="mt-0.5 text-sm text-muted-foreground">{item.org}</p>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {item.summary}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="bg-band py-16 md:py-20">
          <div className="mx-auto w-[min(1100px,90%)]">
            <p className="text-xs font-extrabold tracking-[0.18em] text-primary uppercase">
              Selected work
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              Academic projects
            </h2>
            <p className="mt-2 max-w-2xl text-muted-foreground">
              Project summaries based on the work described in my resume.
            </p>
            <div className="mt-7 grid gap-4 md:grid-cols-2">
              {PROJECTS.map((project) => (
                <article
                  key={project.title}
                  className="flex flex-col rounded-2xl border border-border bg-card p-6"
                >
                  <h3 className="text-xl font-bold text-foreground">{project.title}</h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-cobalt-soft px-3 py-1 text-xs font-semibold text-cobalt-soft-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="education" className="py-16 md:py-20">
          <div className="mx-auto w-[min(1100px,90%)]">
            <p className="text-xs font-extrabold tracking-[0.18em] text-primary uppercase">
              Education
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              Academic background
            </h2>
            <div className="mt-7 grid gap-4 md:grid-cols-3">
              {EDUCATION.map((edu) => (
                <article key={edu.degree} className="rounded-2xl border border-border bg-card p-6">
                  <span className="text-xs font-extrabold tracking-[0.14em] text-primary">
                    {edu.period}
                  </span>
                  <h3 className="mt-2 text-lg font-bold text-foreground">{edu.degree}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{edu.institution}</p>
                  <span className="mt-4 inline-block text-sm font-extrabold text-primary">
                    {edu.grade}
                  </span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="certifications" className="bg-band py-16 md:py-20">
          <div className="mx-auto w-[min(1100px,90%)]">
            <p className="text-xs font-extrabold tracking-[0.18em] text-primary uppercase">
              Learning
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Certifications</h2>
            <div className="mt-7 grid gap-3.5 sm:grid-cols-2">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.title}
                  className="flex items-center gap-3.5 rounded-xl border border-border bg-card p-4.5"
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-cobalt-soft text-primary">
                    <Check className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <strong className="block text-sm font-bold text-foreground">
                      {cert.title}
                    </strong>
                    <span className="text-xs text-muted-foreground">{cert.subtitle}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="py-16 md:py-20">
          <div className="mx-auto w-[min(1100px,90%)]">
            <div className="grid gap-8 rounded-3xl bg-navy p-8 text-navy-foreground md:grid-cols-2 md:p-11">
              <div>
                <p className="text-xs font-extrabold tracking-[0.18em] text-navy-muted uppercase">
                  Contact
                </p>
                <h2 className="mt-2.5 text-3xl leading-tight font-bold sm:text-4xl">
                  Let&apos;s build
                  <br />
                  something meaningful.
                </h2>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-navy-muted">
                  I&apos;m interested in entry-level software development opportunities and
                  connecting with people working on useful technology.
                </p>
              </div>
              <div className="min-w-0">
                <div className="grid content-center gap-3 text-sm">
                  {CONTACT_LINKS.map((item) => {
                    const Icon =
                      item.icon === "mail"
                        ? Mail
                        : item.icon === "phone"
                          ? Phone
                          : item.icon === "location"
                            ? MapPin
                            : ArrowUpRight;
                    return (
                      <div key={item.label} className="flex items-center gap-2.5">
                        <Icon className="h-4 w-4 shrink-0 text-navy-muted" aria-hidden="true" />
                        {item.href ? (
                          <a
                            href={item.href}
                            target={item.href.startsWith("http") ? "_blank" : undefined}
                            rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                            className="underline decoration-navy-muted/60 underline-offset-4 transition-colors hover:text-cobalt-soft"
                          >
                            {item.label}
                          </a>
                        ) : (
                          <span>{item.label}</span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>
        <section id="message" aria-labelledby="message-heading" className="scroll-mt-20 border-t border-border bg-band py-16 md:py-20">
          <div className="mx-auto w-[min(680px,90%)]">
            <h2 id="message-heading" className="text-3xl font-bold sm:text-4xl">Send a message</h2>
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="py-7 text-center text-xs text-muted-foreground">
        © 2026 Yashaswini Veeranki · Personal Portfolio
      </footer>
    </div>
  );
}
