import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight, Check, Mail, MapPin, Phone } from "lucide-react";
import profilePhoto from "@/assets/yashaswini-passport.png.asset.json";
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
      { name: "twitter:card", content: "summary_large_image" },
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
          <nav aria-label="Primary" className="flex items-center gap-4 overflow-x-auto text-sm text-muted-foreground sm:gap-6">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} className="whitespace-nowrap transition-colors hover:text-primary">
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main id="home">
        <section className="hero-surface border-b border-border py-16 md:py-22">
          <div className="mx-auto grid w-[min(1100px,90%)] items-center gap-10 md:grid-cols-[1.45fr_0.85fr] md:gap-12">
            <div>
              <p className="text-xs font-extrabold tracking-[0.18em] text-primary uppercase">
                Computer Science Engineer · Developer
              </p>
              <h1 className="mt-4 text-5xl leading-[1.03] font-extrabold tracking-tight sm:text-6xl md:text-7xl">
                Hi, I&apos;m
                <br />
                <span className="text-primary">Yashaswini</span>
                <br />
                Veeranki.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                A Computer Science and Engineering graduate focused on Python and full stack
                development, with hands-on internship and research experience across web
                technologies and IoT.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-bold text-primary-foreground transition-opacity hover:opacity-90"
                >
                  Explore my work
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center rounded-lg border border-border bg-card px-5 py-3 text-sm font-bold text-foreground transition-colors hover:border-primary/40 hover:text-primary"
                >
                  Get in touch
                </a>
              </div>
            </div>

            <aside className="max-w-md rounded-3xl bg-navy p-7 text-navy-foreground shadow-xl">
              <img
                src={profilePhoto.url}
                alt="Yashaswini Veeranki"
                width={350}
                height={450}
                fetchPriority="high"
                className="mx-auto mb-6 aspect-[35/45] w-full max-w-[260px] rounded-lg border border-navy-border bg-card object-cover object-top"
              />
              <p className="text-xs font-bold tracking-[0.18em] text-navy-muted uppercase">My Profile</p>
              <h2 className="mt-1.5 text-2xl font-bold">Python Full Stack Developer</h2>
              <p className="mt-2 text-sm leading-relaxed text-navy-muted">
                Building my skills in software development, web applications, and practical
                technology solutions.
              </p>
              <div className="mt-5 border-t border-navy-border pt-4 text-sm text-cobalt-soft">
                B.Tech · CSE (Internet of Things)
                <br />
                Class of 2025 · 7.7 CGPA
              </div>
            </aside>
          </div>
        </section>

        <section id="about" className="py-16 md:py-20">
          <div className="mx-auto w-[min(1100px,90%)]">
            <p className="text-xs font-extrabold tracking-[0.18em] text-primary uppercase">01 / About</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">A little about me</h2>
            <div className="mt-7 grid gap-6 md:grid-cols-[1.2fr_0.8fr]">
              <div className="rounded-2xl border border-border bg-card p-6 sm:p-7">
                <p className="leading-relaxed text-muted-foreground">
                  I&apos;m an engineering graduate with a foundation in IoT and software
                  development. My experience includes developing full-stack web applications during
                  an internship, contributing to IoT research, and building academic projects
                  involving machine learning, image recognition, and virtual reality. I enjoy
                  learning new technologies and applying technical knowledge to real-world
                  problems. I&apos;m currently looking to grow in a software development role, with
                  a particular interest in Python full stack development.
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
            <p className="text-xs font-extrabold tracking-[0.18em] text-primary uppercase">02 / Toolkit</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Technical skills</h2>
            <p className="mt-2 max-w-2xl text-muted-foreground">
              Technologies and tools listed in my resume.
            </p>
            <div className="mt-7 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
              {SKILLS.map((skill) => (
                <div key={skill.name} className="rounded-xl border border-border bg-card p-5">
                  <strong className="block text-base font-bold text-foreground">{skill.name}</strong>
                  <span className="mt-1 block text-sm text-muted-foreground">{skill.detail}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="py-16 md:py-20">
          <div className="mx-auto w-[min(1100px,90%)]">
            <p className="text-xs font-extrabold tracking-[0.18em] text-primary uppercase">03 / Experience</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Internship &amp; research</h2>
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
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.summary}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="bg-band py-16 md:py-20">
          <div className="mx-auto w-[min(1100px,90%)]">
            <p className="text-xs font-extrabold tracking-[0.18em] text-primary uppercase">04 / Selected work</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Academic projects</h2>
            <p className="mt-2 max-w-2xl text-muted-foreground">
              Project summaries based on the work described in my resume.
            </p>
            <div className="mt-7 grid gap-4 md:grid-cols-2">
              {PROJECTS.map((project) => (
                <article
                  key={project.code}
                  className="flex flex-col rounded-2xl border border-border bg-card p-6"
                >
                  <span className="text-xs font-extrabold tracking-[0.12em] text-primary">
                    {project.code}
                  </span>
                  <h3 className="mt-2 text-xl font-bold text-foreground">{project.title}</h3>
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
            <p className="text-xs font-extrabold tracking-[0.18em] text-primary uppercase">05 / Education</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Academic background</h2>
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
            <p className="text-xs font-extrabold tracking-[0.18em] text-primary uppercase">06 / Learning</p>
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
                    <strong className="block text-sm font-bold text-foreground">{cert.title}</strong>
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
                  07 / Contact
                </p>
                <h2 className="mt-2.5 text-3xl leading-tight font-bold sm:text-4xl">
                  Let&apos;s build
                  <br />
                  something meaningful.
                </h2>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-navy-muted">
                  I&apos;m interested in entry-level software development opportunities and connecting
                  with people working on useful technology.
                </p>
              </div>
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
        </section>
      </main>

      <footer className="py-7 text-center text-xs text-muted-foreground">
        © 2026 Yashaswini Veeranki · Personal Portfolio
      </footer>
    </div>
  );
}
