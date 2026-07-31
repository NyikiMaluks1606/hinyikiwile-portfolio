export default function Home() {
  return (
    <main className="relative min-h-screen bg-black text-white overflow-x-hidden">
      {/* 🌌 Background Glow */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-black"></div>

        <div className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-blue-500 opacity-20 blur-[120px] rounded-full"></div>

        <div className="absolute bottom-[-200px] right-[-100px] w-[500px] h-[500px] bg-purple-600 opacity-20 blur-[120px] rounded-full"></div>

        <div className="absolute top-[30%] left-[-150px] w-[400px] h-[400px] bg-cyan-400 opacity-10 blur-[120px] rounded-full"></div>
      </div>

      {/* 🌐 NAVBAR */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-black/40 backdrop-blur-md border-b border-gray-800">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">

          <div className="text-cyan-400 font-bold tracking-wide">
            HINYIKIWILE MALULEKE
          </div>

          <div className="hidden md:flex gap-6 text-sm items-center">

            <a href="#home" className="text-gray-300 hover:text-cyan-400 transition">Home</a>
            <a href="#projects" className="text-gray-300 hover:text-cyan-400 transition">Projects</a>
            <a href="#skills" className="text-gray-300 hover:text-purple-400 transition">Skills</a>
            <a href="#education" className="text-gray-300 hover:text-green-400 transition">Education</a>
            <a href="#contact" className="text-gray-300 hover:text-cyan-400 transition">Contact</a>

            {/* 📄 CV BUTTON */}
            <a
              href="/cv.pdf"
              download
              className="ml-4 px-4 py-1 rounded-lg border border-cyan-400 text-cyan-300 hover:bg-cyan-400 hover:text-black transition shadow-[0_0_15px_rgba(34,211,238,0.3)]"
            >
              Download CV
            </a>

          </div>

        </div>
      </nav>

      {/* 🏠 HERO */}
      <section id="home" className="min-h-screen flex flex-col items-center justify-center text-center px-6 pt-24">

        <h1 className="text-5xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 drop-shadow-[0_0_20px_rgba(56,189,248,0.5)]">
          Hi, I'm Hinyikiwile Maluleke 
        </h1>

        <p className="text-cyan-300 mb-2 text-lg tracking-wide">
          &gt; BSc IT Final-Year Student | Software Developer
        </p>

        <div className="border border-gray-800 bg-black/40 backdrop-blur-md p-5 rounded-xl max-w-2xl mb-8">
          <p className="text-gray-300 leading-relaxed">
            I'm a final-year Information Technology student at North-West University with
            a passion for backend software engineering, cybersecurity and enterprise
            application development. I enjoy building secure, scalable software using
            Java, Spring Boot, SQL and modern development practices while continuously
            expanding my skills through real-world projects.
          </p>
        </div>

        <div className="flex gap-4">
          <a
            href="#projects"
            className="px-6 py-2 rounded-xl font-medium border border-cyan-400 text-cyan-300 hover:bg-cyan-400 hover:text-black transition"
          >
            View Projects
          </a>

          <a
            href="#contact"
            className="px-6 py-2 rounded-xl font-medium border border-purple-500 text-purple-300 hover:bg-purple-500 hover:text-black transition"
          >
            Contact Me
          </a>
        </div>

      </section>

      {/* 💼 PROJECTS */}
      <section id="projects" className="py-20 px-6 max-w-6xl mx-auto">

        <h2 className="text-3xl font-bold mb-10 text-center text-cyan-300">
          My Projects
        </h2>

          {/* SecureAuth */}

          <div className="bg-black/40 backdrop-blur-md p-6 rounded-2xl border border-yellow-500 hover:border-cyan-400 transition hover:shadow-[0_0_25px_rgba(34,211,238,0.2)]">

            <div className="flex justify-between items-center mb-3">

              <h3 className="text-xl font-semibold text-cyan-400">
                SecureAuth System
              </h3>

              <span className="px-3 py-1 rounded-full bg-yellow-500/20 text-yellow-300 text-xs">
                🟡 In Progress
              </span>

            </div>

            <p className="text-gray-300 text-sm leading-relaxed mb-5">
              A modern authentication and authorization REST API built with Java,
              Spring Boot and Spring Security. The application provides secure user
              registration, BCrypt password hashing, JWT authentication and a layered
              architecture following enterprise software development best practices.
            </p>

            <div className="flex flex-wrap gap-2 mb-5">

              {[
                "Java 21",
                "Spring Boot",
                "Spring Security",
                "JWT",
                "BCrypt",
                "MySQL",
                "REST API",
                "JPA",
                "Hibernate",
                "Maven"
              ].map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500 text-cyan-300 text-xs"
                >
                  {tech}
                </span>
              ))}

            </div>

            <div className="flex flex-wrap gap-3">

              <a
                href="https://github.com/NyikiMaluks1606/secure-auth-system"
                target="_blank"
                className="px-4 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-black font-medium transition"
              >
                View Project
              </a>

              <button
                disabled
                className="px-4 py-2 rounded-lg bg-gray-700 text-gray-400 cursor-not-allowed"
              >
                Live Demo (Coming Soon)
              </button>

            </div>

          </div>

          <div className="bg-black/40 backdrop-blur-md p-6 rounded-2xl border border-gray-800 hover:border-cyan-400 transition hover:shadow-[0_0_25px_rgba(34,211,238,0.2)]">

            <h3 className="text-xl font-semibold mb-2 text-cyan-400">
              Enterprise Network Infrastructure Design
            </h3>

          <p className="text-gray-300 text-sm leading-relaxed mb-5">
            Designed and simulated a secure, scalable enterprise network using Cisco Packet Tracer.
            Configured VLANs, routers, switches, DHCP, and DNS services to support 50+ devices.
            Implemented network segmentation to improve security, optimize performance, and ensure reliable communication across the network.
          </p>

          <div className="flex flex-wrap gap-3">

            <a
              href="https://github.com/tibz-dev/office-network-design-cmpg315"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-black font-medium transition"
            >
              View Project
            </a>

            <a
              href="/docs/Enterprise-Network-Infrastructure-Design.pdf"
              target="_blank"
              className="px-4 py-2 rounded-lg border border-purple-400 text-purple-300 hover:bg-purple-500 hover:text-black transition"
            >
              View Documentation
            </a>

          </div>

        </div>
      </section>

      {/* 🧠 SKILLS */}
      <section id="skills" className="py-20 text-center px-6 max-w-6xl mx-auto">

        <h2 className="text-3xl font-bold mb-10 text-cyan-400">
          Skills
        </h2>

        <div className="grid md:grid-cols-2 gap-6 text-left">

          {/* Languages */}
          <div className="bg-black/40 border border-gray-800 p-6 rounded-2xl backdrop-blur-md hover:border-cyan-400 transition">
            <h3 className="text-xl font-semibold mb-4 text-cyan-300">
              Languages
            </h3>
            <p className="text-gray-300 leading-relaxed">
              Java, C#, Python, C++
            </p>
          </div>

          {/* Backend & Web */}
          <div className="bg-black/40 border border-gray-800 p-6 rounded-2xl backdrop-blur-md hover:border-purple-400 transition">
            <h3 className="text-xl font-semibold mb-4 text-purple-300">
              Backend & Web
            </h3>
            <p className="text-gray-300 leading-relaxed">
              Spring Boot, REST APIs, Maven, HTML, CSS, JavaScript
            </p>
          </div>

          {/* Tools */}
          <div className="bg-black/40 border border-gray-800 p-6 rounded-2xl backdrop-blur-md hover:border-green-400 transition">
            <h3 className="text-xl font-semibold mb-4 text-green-300">
              Tools
            </h3>
            <p className="text-gray-300 leading-relaxed">
              IntelliJ IDEA, VS Code, Git, GitHub, BlueJ, Code::Blocks
            </p>
          </div>

          {/* Databases */}
          <div className="bg-black/40 border border-gray-800 p-6 rounded-2xl backdrop-blur-md hover:border-yellow-400 transition">
            <h3 className="text-xl font-semibold mb-4 text-yellow-300">
              Databases
            </h3>
            <p className="text-gray-300 leading-relaxed">
              SQL Fundamentals, MySQL
            </p>
          </div>
          <div className="bg-black/40 border border-gray-800 p-6 rounded-2xl backdrop-blur-md hover:border-cyan-400 transition">

          <h3 className="text-xl font-semibold mb-4 text-cyan-300">
          Currently Learning
          </h3>

          <p className="text-gray-300 leading-relaxed">
          Docker, CI/CD, GitHub Actions, Swagger/OpenAPI, Microservices
          </p>

          </div>
        </div>

</section>

      {/* 🎓 EDUCATION */}
      <section id="education" className="py-20 text-center px-6">

              <h2 className="text-3xl font-bold mb-8 text-green-400">
                 Education
            </h2>

            <div className="max-w-2xl mx-auto bg-black/40 border border-gray-800 p-6 rounded-2xl backdrop-blur-md hover:border-green-400 transition text-left">

            <p className="text-xl font-semibold text-white">
              North-West University (2022 – Present)
            </p>

            <p className="text-gray-300 mt-1">
              BSc Information Technology — Final Year
            </p>

            <p className="text-gray-400 mt-4 leading-relaxed text-sm">
              My degree has equipped me with strong foundations in software engineering,
              object-oriented programming, database systems, networking, systems analysis,
              cybersecurity, and web technologies. Through practical projects, I have gained
              experience designing, developing, and deploying software solutions while
              following industry-standard development practices.
            </p>

            {/* Certifications */}
            <div className="mt-8 border-t border-gray-700 pt-6">
              <h3 className="text-lg font-semibold text-cyan-400 mb-4">
                Certifications
              </h3>

              <ul className="space-y-3 text-gray-300">
                <li>
                  🛡️ <span className="font-semibold text-white">
                    Cisco Networking Academy
                  </span>
                  <br />
                  Introduction to Cybersecurity
                </li>

                <li>
                  ☁️ <span className="font-semibold text-white">
                    Oracle
                  </span>
                  <br />
                  Oracle Cloud Infrastructure (OCI) 2025 Certified
                </li>
              </ul>
            </div>

          </div>


</section>

      {/* 📞 CONTACT */}
      <section id="contact" className="py-20 text-center px-6">

  <h2 className="text-3xl font-bold mb-8 text-cyan-400">
    Contact
  </h2>

  <div className="max-w-2xl mx-auto bg-black/40 border border-gray-800 p-6 rounded-2xl backdrop-blur-md hover:border-cyan-400 transition text-left space-y-4">

    {/* Cell */}
    <div className="flex items-center gap-3">
      <span className="text-cyan-400">📱</span>
      <p className="text-gray-300">
        <span className="text-white font-semibold">Cell:</span> 081 327 4259
      </p>
    </div>

    {/* Email */}
    <div className="flex items-center gap-3">
      <span className="text-purple-400">📧</span>
      <a
        href="mailto:hinyikiwile17@gmail.com"
        className="text-gray-300 hover:text-purple-400 transition"
      >
        <span className="text-white font-semibold">Email:</span> hinyikiwile17@gmail.com
      </a>
    </div>

    {/* LinkedIn */}
    <div className="flex items-center gap-3">
      <span className="text-blue-400">💼</span>
      <a
        href="https://www.linkedin.com/in/hinyikiwile-maluleke-10a4403b1?utm_source=share_via&utm_content=profile&utm_medium=member_ios"
        target="_blank"
        className="text-gray-300 hover:text-blue-400 transition break-all"
      >
        <span className="text-white font-semibold">LinkedIn:</span> View Profile
      </a>
    </div>

    {/* GitHub */}
    <div className="flex items-center gap-3">
      <span className="text-green-400">💻</span>
      <a
        href="https://github.com/NyikiMaluks1606"
        target="_blank"
        className="text-gray-300 hover:text-green-400 transition break-all"
      >
        <span className="text-white font-semibold">GitHub:</span> View Repositories
      </a>
    </div>

  </div>

</section>

    </main>
  );
}