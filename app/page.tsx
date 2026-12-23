import Progress from "@/components/Progress";
import Projects from "@/components/Projects";
import RagTrace from "@/components/RagTrace";
import RobotHead from "@/components/RobotHead";
import { site, stack, glance, education, selfStudy, now } from "@/data/site";

export default function Home() {
  return (
    <>
      <Progress />
      <header className="site">
        <div className="wrap bar">
          <a href="#top" className="brand">
            {site.name}
          </a>
          <nav aria-label="Primary">
            <a href="#about">About</a>
            <a href="#education">Education</a>
            <a href="#work">Work</a>
            <a href="#stack">Stack</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="wrap hero">
          <div className="hero-grid">
            <h1 className="hero-title">I build LLM systems that retrieve, reason, and act.</h1>
            <div className="hero-body">
              <p className="lede">
                {site.role} focused on agentic RAG, forecasting, and models small enough to run on my own GPU. I&apos;m a
                third-year Information Systems student, and I&apos;m looking for my first AI engineering role.
              </p>
              <div className="actions">
                <a className="btn" href="#work">
                  See the projects
                </a>
                <a className="text-link" href={`mailto:${site.email}`}>
                  Email me
                </a>
              </div>
            </div>
            <RobotHead />
          </div>
          <RagTrace />
        </section>

        <section id="about" className="wrap section">
          <h2>About</h2>
          <div className="about">
            <div className="bio">
              <p>
                I&apos;m Mostafa, a third-year Information Systems student at Capital University in Egypt. My work sits on
                the engineering side of LLM systems: retrieval that finds the right passage, agents that know when to call
                a tool, and pipelines that can be measured, versioned, and rerun.
              </p>
              <p>
                I like problems where the system around the model decides whether it works. In my graduation project that
                means hybrid search with reranking and agents that route work between them. In my forecasting project it
                means a baseline to beat, honest validation, and a retraining trigger.
              </p>
              <p>
                I also run models locally, because fitting a 7B model into 6 GB of VRAM teaches you things an API never
                will. I&apos;m looking for an internship or junior role where I can ship LLM systems with a team.
              </p>
            </div>
            <dl className="glance">
              {glance.map((g) => (
                <div key={g.k}>
                  <dt>{g.k}</dt>
                  <dd>{g.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="education" className="wrap section">
          <h2>Education</h2>
          <div className="edu">
            <div className="edu-main">
              <h3>{education.school}</h3>
              <p className="edu-sub">{education.faculty}</p>
              <p>
                {education.program}, {education.status.toLowerCase()}. GPA {education.gpa} with {education.credits.toLowerCase()}.
              </p>
              <p className="edu-course">{education.coursework}</p>
            </div>
            <div>
              <h3 className="mini">Beyond the classroom</h3>
              <ul className="study">
                {selfStudy.map((s) => (
                  <li key={s.t}>
                    <strong>{s.t}</strong>
                    <span>{s.d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="work" className="wrap section">
          <h2>Projects</h2>
          <p className="section-note">Each status is current. Open a project for the engineering decisions behind it.</p>
          <Projects />
        </section>

        <section id="stack" className="wrap section">
          <h2>Stack</h2>
          <div className="stack-grid">
            {stack.map((g) => (
              <div key={g.group}>
                <h3>{g.group}</h3>
                <ul>
                  {g.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="section-note wide">
            Most of this runs on my own hardware: Qwen2.5 7B through Ollama on an RTX 3060, and LoRA/QLoRA fine-tuning of
            Mistral 7B with Unsloth.
          </p>
        </section>

        <section id="now" className="wrap section">
          <h2>Right now</h2>
          <div className="now">
            <div>
              <h3 className="mini">Building</h3>
              <ul>
                {now.building.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="mini">Learning</h3>
              <ul>
                {now.learning.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="contact" className="wrap section last">
          <h2>Contact</h2>
          <p className="section-note wide">Open to AI engineering internships and junior roles. Email is the fastest way to reach me.</p>
          <ul className="contact">
            <li>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
            <li>
              <a href={site.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
            </li>
            <li>
              <a href={site.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </li>
          </ul>
        </section>
      </main>

      <footer className="wrap foot">
        <span>
          © {new Date().getFullYear()} {site.name}
        </span>
      </footer>
    </>
  );
}
