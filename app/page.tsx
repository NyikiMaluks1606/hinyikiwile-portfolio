
const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

const skillGroups = [
  {
    title: "Programming Languages",
    number: "01",
    skills: ["Java", "C#", "Python", "C++", "JavaScript"],
  },
  {
    title: "Backend Development",
    number: "02",
    skills: [
      "Spring Boot",
      "Spring Security",
      "REST APIs",
      "Maven",
      "Hibernate",
    ],
  },
  {
    title: "Frontend Development",
    number: "03",
    skills: ["HTML", "CSS", "JavaScript", "React", "Next.js"],
  },
  {
    title: "Databases",
    number: "04",
    skills: ["MySQL", "Oracle SQL", "SQL Fundamentals"],
  },
  {
    title: "Developer Tools",
    number: "05",
    skills: ["IntelliJ IDEA", "VS Code", "Git", "GitHub", "BlueJ"],
  },
  {
    title: "Currently Learning",
    number: "06",
    skills: [
      "Docker",
      "CI/CD",
      "GitHub Actions",
      "Microservices",
    ],
  },
];

const technologies = [
  "Java 21",
  "Spring Boot",
  "Spring Security",
  "JWT",
  "BCrypt",
  "MySQL",
  "Hibernate",
  "Maven",
  "Next.js",
  "REST API",
  "JUnit",
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#080b18] text-white selection:bg-cyan-400/30">

      {/* BACKGROUND */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <div className="absolute inset-0 bg-[#080b18]" />

        <div className="absolute -top-60 left-1/2 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-blue-600/20 blur-[140px]" />

        <div className="absolute top-[35%] -left-60 h-[500px] w-[500px] rounded-full bg-cyan-500/10 blur-[130px]" />

        <div className="absolute bottom-0 -right-60 h-[600px] w-[600px] rounded-full bg-violet-600/15 blur-[140px]" />
      </div>

      {/* NAVIGATION */}
      <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-[#080b18]/85 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

          <a href="#home" className="text-xl font-bold tracking-wide">
            <span className="text-cyan-400">H</span>
            <span className="text-white">M.</span>
          </a>

          {/* Desktop navigation */}
          <div className="hidden items-center gap-8 md:flex">
            {navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm text-slate-300 transition hover:text-cyan-400"
              >
                {item.label}
              </a>
            ))}

            <a
              href="/cv.pdf"
              download
              className="rounded-lg border border-cyan-400/60 px-5 py-2.5 text-sm font-semibold text-cyan-300 transition hover:bg-cyan-400 hover:text-black"
            >
              Download CV
            </a>
          </div>

          {/* Mobile navigation */}
          <details className="relative md:hidden">
            <summary className="cursor-pointer list-none rounded-lg border border-white/15 px-4 py-2 text-sm">
              Menu <span className="ml-2 text-cyan-400">☰</span>
            </summary>

            <div className="absolute right-0 top-14 flex w-56 flex-col gap-4 rounded-xl border border-white/10 bg-[#11172a] p-5 shadow-2xl">
              {navigation.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-sm text-slate-300 hover:text-cyan-400"
                >
                  {item.label}
                </a>
              ))}

              <a
                href="/cv.pdf"
                download
                className="border-t border-white/10 pt-4 text-sm font-semibold text-cyan-300"
              >
                Download CV
              </a>
            </div>
          </details>

        </nav>
      </header>

      {/* HERO */}
      <section
        id="home"
        className="mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 pb-20 pt-32"
      >
        <div className="max-w-4xl">

          <p className="mb-7 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
            <span className="h-px w-10 bg-cyan-400" />
            IT Graduate · Software Developer · South Africa
          </p>

          <h1 className="text-5xl font-bold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
            Hi, I'm
            <br />
            Hinyikiwile Maluleke.
            <br />
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-500 bg-clip-text text-transparent">
              I build software.
            </span>
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-300">
            I'm an Information Technology graduate and Software Developer
            focused on backend engineering, application security and
            full-stack development. I enjoy turning complex problems
            into practical software solutions using Java, Spring Boot,
            databases and modern web technologies.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {[
              "Backend Engineering",
              "Full-Stack Development",
              "Application Security",
            ].map((item) => (
              <span
                key={item}
                className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300"
              >
                {item}
              </span>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-xl bg-cyan-400 px-7 py-3.5 font-semibold text-slate-950 transition hover:bg-cyan-300"
            >
              Explore My Work →
            </a>

            <a
              href="#contact"
              className="rounded-xl border border-white/20 px-7 py-3.5 font-semibold text-white transition hover:border-violet-400 hover:text-violet-300"
            >
              Get In Touch
            </a>
          </div>

          <p className="mt-16 text-sm text-slate-500">
            Building practical solutions and continuously growing as a software developer.
          </p>

        </div>
      </section>

      
      {/* ABOUT */}
      <section
        id="about"
        className="scroll-mt-24 border-y border-white/5 bg-white/[0.02] px-6 py-24"
      >
        <div className="mx-auto max-w-7xl">

          <div className="mb-12">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
              A Little About Me
            </p>

            <h2 className="mt-3 text-4xl font-bold">
              Beyond the code.
            </h2>

            <p className="mt-4 max-w-2xl leading-7 text-slate-400">
              My background, approach to software development
              and the areas of technology I'm passionate about.
            </p>
          </div>

          <div className="grid gap-12 md:grid-cols-[1.2fr_0.8fr]">

            {/* ABOUT DESCRIPTION */}
            <div className="space-y-6 text-slate-300">

              <p className="text-lg leading-8">
                I'm an Information Technology graduate from
                North-West University and a Software Developer
                interested in building practical, reliable and
                secure software applications.
              </p>

              <p className="leading-8">
                My development interests centre around backend
                engineering, application security and full-stack
                development. I particularly enjoy working with
                Java and Spring Boot to build REST APIs, implement
                application logic and develop secure backend systems.
              </p>

              <p className="leading-8">
                Through my projects, I've gained hands-on experience
                with authentication, authorization, database
                integration, API development and modern frontend
                technologies. I also enjoy understanding how the
                different parts of an application work together,
                from the backend infrastructure to the user interface.
              </p>

              <p className="leading-8">
                I'm continuously strengthening my engineering skills,
                exploring new technologies and looking for opportunities
                to contribute to meaningful software development work.
              </p>

              <div className="pt-3">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 font-semibold text-cyan-400 transition hover:text-cyan-300"
                >
                  Let's connect
                  <span>→</span>
                </a>
              </div>

            </div>

            {/* PROFESSIONAL FOCUS */}
            <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-1">

              <article className="rounded-2xl border border-cyan-400/20 bg-[#10162a] p-6 transition hover:border-cyan-400/50">

                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-400/10 text-xl text-cyan-300">
                  {"</>"}
                </div>

                <h3 className="text-lg font-semibold">
                  Backend Engineering
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-400">
                  Developing APIs, application logic, authentication
                  systems and database-driven applications.
                </p>

              </article>

              <article className="rounded-2xl border border-violet-400/20 bg-[#10162a] p-6 transition hover:border-violet-400/50">

                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-violet-400/10 text-xl text-violet-300">
                  {"🔐"}
                </div>

                <h3 className="text-lg font-semibold">
                  Application Security
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-400">
                  Implementing secure authentication, access control,
                  token management and application protection.
                </p>

              </article>

              <article className="rounded-2xl border border-blue-400/20 bg-[#10162a] p-6 transition hover:border-blue-400/50">

                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-400/10 text-xl text-blue-300">
                  {"⚡"}
                </div>

                <h3 className="text-lg font-semibold">
                  Full-Stack Development
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-400">
                  Connecting backend services with modern web
                  interfaces to build complete applications.
                </p>

              </article>

            </div>
          </div>

        </div>
      </section>


      {/* PROJECTS */}
      <section
        id="projects"
        className="mx-auto max-w-7xl scroll-mt-24 px-6 py-24"
      >
        <div className="mb-12">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
            Selected Work
          </p>

          <h2 className="mt-3 text-4xl font-bold">
            Projects
          </h2>

          <p className="mt-4 max-w-2xl leading-7 text-slate-400">
            Practical software development projects demonstrating
            my experience in application development, system design,
            security and technical problem-solving.
          </p>
        </div>

        {/* FEATURED PROJECT */}
        <article className="overflow-hidden rounded-3xl border border-violet-400/30 bg-gradient-to-br from-[#151b35] to-[#0d1224] shadow-[0_20px_80px_rgba(0,0,0,0.25)]">

          <div className="grid gap-10 p-7 md:grid-cols-[1.3fr_0.7fr] md:p-10">

            <div>
              <div className="mb-6 flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs font-semibold text-amber-300">
                  In Development
                </span>

                <span className="text-xs uppercase tracking-widest text-slate-500">
                  Featured Project
                </span>
              </div>

              <h3 className="text-3xl font-bold">
                SecureAuthSystem
              </h3>

              <p className="mt-5 leading-8 text-slate-300">
                A full-stack authentication and authorization platform
                built with Java, Spring Boot and Next.js. The system
                provides secure account registration, email verification,
                authentication, refresh-token management and
                role-based access control.
              </p>

              <p className="mt-4 leading-7 text-slate-400">
                Its security implementation includes BCrypt password
                hashing, JWT authentication using HttpOnly cookies,
                CSRF protection and refresh-token revocation.
                The backend also includes automated testing and
                API documentation.
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-9 flex flex-wrap gap-4">
                <a
                  href="https://github.com/NyikiMaluks1606/secure-auth-system"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
                >
                  View on GitHub ↗
                </a>

                <span className="rounded-lg border border-white/15 px-5 py-3 text-sm text-slate-400">
                  Live demo coming soon
                </span>
              </div>
            </div>

            {/* PROJECT HIGHLIGHTS */}
            <div className="flex flex-col justify-center gap-4">

              <div className="rounded-2xl border border-white/10 bg-black/20 p-6">
                <p className="text-sm text-slate-400">
                  Backend testing milestone
                </p>

                <p className="mt-2 text-5xl font-bold text-cyan-400">
                  70
                </p>

                <p className="mt-1 text-sm text-slate-400">
                  Automated tests passing
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-black/20 p-6">
                <p className="text-sm text-slate-400">
                  Engineering focus
                </p>

                <p className="mt-2 text-xl font-semibold">
                  Secure API Development
                </p>

                <p className="mt-2 text-sm leading-6 text-slate-400">
                  Authentication, authorization, session management
                  and secure application architecture.
                </p>
              </div>

            </div>
          </div>
        </article>

        {/* SECOND PROJECT */}
        <div className="mt-6 grid gap-6 md:grid-cols-2">

          <article className="rounded-2xl border border-white/10 bg-white/[0.03] p-7 transition hover:border-cyan-400/40">

            <p className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
              Networking
            </p>

            <h3 className="mt-4 text-xl font-bold">
              Enterprise Network Infrastructure Design
            </h3>

            <p className="mt-4 text-sm leading-7 text-slate-400">
              Designed and simulated an enterprise network using
              Cisco Packet Tracer. Configured VLANs, routers, switches,
              DHCP and DNS services, with network segmentation
              to improve security and communication.
            </p>

            <div className="mt-6 flex flex-wrap gap-4">
              <a
                href="https://github.com/tibz-dev/office-network-design-cmpg315"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-cyan-400 hover:text-cyan-300"
              >
                GitHub Repository ↗
              </a>

              <a
                href="/docs/Enterprise-Network-Infrastructure-Design.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-violet-300 hover:text-violet-200"
              >
                Documentation ↗
              </a>
            </div>
          </article>

          <article className="flex flex-col justify-center rounded-2xl border border-dashed border-white/15 bg-white/[0.02] p-7">

            <p className="text-xs font-semibold uppercase tracking-widest text-violet-400">
              More to come
            </p>

            <h3 className="mt-4 text-xl font-bold">
              Always Building
            </h3>

            <p className="mt-4 text-sm leading-7 text-slate-400">
              I'm continuously developing new applications and
              strengthening my software engineering skills.
              More projects will be added as they take shape.
            </p>
          </article>

        </div>
      </section>

      {/* SKILLS */}
      <section
        id="skills"
        className="scroll-mt-24 border-y border-white/5 bg-white/[0.02] px-6 py-24"
      >
        <div className="mx-auto max-w-7xl">

          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-400">
            Technical Toolkit
          </p>

          <h2 className="mt-3 text-4xl font-bold">
            Skills & Technologies
          </h2>

          <p className="mt-4 max-w-2xl leading-7 text-slate-400">
            Technologies I use to develop applications, work with data
            and build reliable software systems.
          </p>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((group) => (
              <article
                key={group.title}
                className="rounded-2xl border border-white/10 bg-[#10162a] p-6 transition hover:-translate-y-1 hover:border-violet-400/40"
              >
                <div className="mb-5 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-violet-500/15 font-bold text-violet-300">
                    {group.number}
                  </span>

                  <h3 className="font-semibold">
                    {group.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg bg-white/5 px-3 py-2 text-xs text-slate-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* EDUCATION */}
      <section
        id="education"
        className="mx-auto max-w-7xl scroll-mt-24 px-6 py-24"
      >
        <div className="mb-12">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-green-400">
            Academic Background
          </p>

          <h2 className="mt-3 text-4xl font-bold">
            Education & Certifications
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-2">

          <article className="rounded-2xl border border-white/10 bg-white/[0.03] p-8 transition hover:border-green-400/40">

            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-green-400/10 text-xl text-green-300">
              🎓
            </div>

            <h3 className="text-xl font-bold">
              North-West University
            </h3>

            <p className="mt-3 text-slate-300">
              Bachelor of Science in Information Technology
            </p>

            <p className="mt-2 text-sm font-semibold text-green-300">
              Graduate · 2022 – 2026
            </p>

            <p className="mt-6 text-sm leading-7 text-slate-400">
              My academic background has developed my foundations
              in software engineering, object-oriented programming,
              database systems, networking, systems analysis,
              cybersecurity and web technologies.
            </p>
          </article>

          <article className="rounded-2xl border border-white/10 bg-white/[0.03] p-8 transition hover:border-cyan-400/40">

            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-400/10 text-xl text-cyan-300">
              🏆
            </div>

            <h3 className="text-xl font-bold">
              Certifications
            </h3>

            <div className="mt-7 space-y-7">

              <div>
                <p className="font-semibold text-white">
                  Cisco Networking Academy
                </p>

                <p className="mt-2 text-sm text-slate-400">
                  Introduction to Cybersecurity
                </p>
              </div>

              <div className="border-t border-white/10 pt-6">
                <p className="font-semibold text-white">
                  Oracle
                </p>

                <p className="mt-2 text-sm text-slate-400">
                  Oracle Cloud Infrastructure (OCI) 2025 Certified
                </p>
              </div>

            </div>
          </article>

        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="scroll-mt-24 px-6 py-24"
      >
        <div className="mx-auto max-w-4xl rounded-3xl border border-cyan-400/20 bg-gradient-to-br from-[#111b35] to-[#111126] p-8 sm:p-12">

          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
              Let's Connect
            </p>

            <h2 className="mt-4 text-4xl font-bold">
              Let's build something meaningful.
            </h2>

            <p className="mx-auto mt-5 max-w-xl leading-7 text-slate-400">
              I'm open to software development opportunities,
              graduate programmes and collaborations.
              Feel free to reach out.
            </p>

            <a
              href="mailto:hinyikiwile17@gmail.com"
              className="mt-8 inline-flex rounded-xl bg-cyan-400 px-7 py-3.5 font-semibold text-slate-950 transition hover:bg-cyan-300"
            >
              Get In Touch →
            </a>
          </div>

          <div className="mt-12 grid gap-6 border-t border-white/10 pt-8 sm:grid-cols-2">

            <div>
              <p className="text-xs uppercase tracking-widest text-slate-500">
                Email
              </p>

              <a
                href="mailto:hinyikiwile17@gmail.com"
                className="mt-2 block break-all text-sm text-slate-300 hover:text-cyan-400"
              >
                hinyikiwile17@gmail.com
              </a>
            </div>

            <div>
              <p className="text-xs uppercase tracking-widest text-slate-500">
                Phone
              </p>

              <a
                href="tel:+27813274259"
                className="mt-2 block text-sm text-slate-300 hover:text-cyan-400"
              >
                081 327 4259
              </a>
            </div>

            <div>
              <p className="text-xs uppercase tracking-widest text-slate-500">
                LinkedIn
              </p>

              <a
                href="https://www.linkedin.com/in/hinyikiwile-maluleke-10a4403b1/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 block text-sm text-slate-300 hover:text-cyan-400"
              >
                View LinkedIn Profile ↗
              </a>
            </div>

            <div>
              <p className="text-xs uppercase tracking-widest text-slate-500">
                GitHub
              </p>

              <a
                href="https://github.com/NyikiMaluks1606"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 block text-sm text-slate-300 hover:text-cyan-400"
              >
                View GitHub Repositories ↗
              </a>
            </div>

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-center text-sm text-slate-500 sm:flex-row">

          <p>
            © {new Date().getFullYear()} Hinyikiwile Maluleke.
          </p>

          <a
            href="#home"
            className="transition hover:text-cyan-400"
          >
            Back to top ↑
          </a>

          <p>
            Designed & developed with purpose.
          </p>

        </div>
      </footer>

    </main>
  );
}
