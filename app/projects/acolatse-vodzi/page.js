
import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";

const technologies = [
  "Next.js",
  "React",
  "Supabase",
  "Tailwind CSS",
  "Git",
  "GitHub",
  "Vercel",
];

const features = [
  {
    number: "01",
    title: "Student search",
    description:
      "Students could search for their names to discover their assigned movie night partners.",
  },
  {
    number: "02",
    title: "Search across both groups",
    description:
      "The matching platform supported searches for both boys and girls.",
  },
  {
    number: "03",
    title: "Persistent assignments",
    description:
      "Students could search repeatedly and still receive their existing partner assignments.",
  },
  {
    number: "04",
    title: "Flexible matching",
    description:
      "The system combined manually assigned pairings with automatically generated matches.",
  },
  {
    number: "05",
    title: "Partner information",
    description:
      "Room details and WhatsApp contact information could be displayed when visibility was enabled.",
  },
];

export default function AcolatseVodziCaseStudy() {
  return (
    <main className={styles.caseStudy}>
      <header className={styles.nav}>
        <Link href="/#projects" className={styles.brand}>
          Prince Elesi
        </Link>

        <Link href="/#projects" className={styles.backLink}>
          <span aria-hidden="true">←</span> Back to projects
        </Link>
      </header>

      <div className={styles.container}>
        <section className={styles.hero}>
          <p className={styles.eyebrow}>
            PROJECT CASE STUDY <span>·</span> 2026
          </p>

          <h1>
            Acolatse Vodzi
            <br />
            <span>Movie Night</span>
          </h1>

          <p className={styles.intro}>
            A web-based movie night matching platform built to help
            students find their assigned movie night partners through
            a searchable matching system.
          </p>

          <div className={styles.heroActions}>
            <a
              href="https://acolatse-vodzi-mvn.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.primaryButton}
            >
              View live website <span aria-hidden="true">↗</span>
            </a>

            <a
              href="https://github.com/princeatsus/acolatse-vodzi-mvn"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.secondaryButton}
            >
              View source code <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className={styles.projectMeta}>
            <div>
              <span>PROJECT</span>
              <strong>Hostel event platform</strong>
            </div>

            <div>
              <span>MY ROLE</span>
              <strong>Design & Development</strong>
            </div>

            <div>
              <span>STATUS</span>
              <strong>Deployed and used</strong>
            </div>
          </div>
        </section>

        <section className={styles.projectVisual}>
          <div className={styles.visualPlaceholder}>
            <Image
              src="/images/acolatse-vodzi.png"
              alt="Acolatse Vodzi Movie Night website homepage"
              fill
              sizes="(max-width: 800px) 100vw, 1200px"
              style={{ objectFit: "cover", objectPosition: "top" }}
            />
          </div>
        </section>

        <section className={styles.contentSection}>
          <div className={styles.sectionLabel}>01 / OVERVIEW</div>

          <div className={styles.sectionContent}>
            <h2>Bringing students together through technology.</h2>

            <p>
              Acolatse Vodzi Movie Night 2026 was a hostel event
              project developed to create excitement among students
              and make it easier for them to discover their assigned
              movie night partners.
            </p>

            <p>
              The idea was to give students a simple online experience
              where they could search for their names and discover
              who they had been paired with for the event.
            </p>
          </div>
        </section>

        <section className={styles.contentSection}>
          <div className={styles.sectionLabel}>02 / THE CHALLENGE</div>

          <div className={styles.sectionContent}>
            <h2>Making partner discovery simple.</h2>

            <p>
              Students needed a convenient way to discover their
              assigned movie night partners without relying on
              manually checking through long lists.
            </p>

            <p>
              The goal was to build an accessible platform that made
              the matching experience straightforward, engaging and
              easy to use.
            </p>
          </div>
        </section>

        <section className={styles.contentSection}>
          <div className={styles.sectionLabel}>03 / MY CONTRIBUTION</div>

          <div className={styles.sectionContent}>
            <h2>From requirements to deployment.</h2>

            <p>
              The project was assigned by the hostel president, who
              explained the expected functionality. I independently
              handled the design and development of the platform.
            </p>

            <p>
              My responsibilities included designing the interface,
              developing the application, setting up the database,
              managing student records and matching data, testing
              the experience and deploying the website.
            </p>

            <p>
              I also used AI tools during development for code
              generation, explanations and debugging. I reviewed,
              tested and adjusted the suggestions as I worked
              through the implementation.
            </p>
          </div>
        </section>

        <section className={styles.contentSection}>
          <div className={styles.sectionLabel}>04 / KEY FEATURES</div>

          <div className={styles.sectionContent}>
            <h2>What the platform does.</h2>

            <div className={styles.featureList}>
              {features.map((feature) => (
                <article className={styles.feature} key={feature.number}>
                  <span className={styles.featureNumber}>
                    {feature.number}
                  </span>

                  <div>
                    <h3>{feature.title}</h3>
                    <p>{feature.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.contentSection}>
          <div className={styles.sectionLabel}>05 / TECHNOLOGY</div>

          <div className={styles.sectionContent}>
            <h2>Tools behind the project.</h2>

            <p>
              The application was developed using a modern web
              technology stack.
            </p>

            <ul className={styles.techList}>
              {technologies.map((technology) => (
                <li key={technology}>{technology}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className={styles.contentSection}>
          <div className={styles.sectionLabel}>06 / OUTCOME</div>

          <div className={styles.sectionContent}>
            <h2>Built for a real event.</h2>

            <p>
              The website was deployed and used by students during
              the hostel movie night experience. Students responded
              positively to the visual design and animations.
            </p>

            <p>
              The project gave me practical experience in taking
              requirements, building a full web application,
              managing backend data, testing and deploying a
              solution for real users.
            </p>
          </div>
        </section>

        <section className={styles.finalCta}>
          <p className={styles.eyebrow}>EXPLORE THE PROJECT</p>

          <h2>See the project in action.</h2>

          <p>
            Explore the deployed platform or take a look at its
            source code.
          </p>

          <div className={styles.heroActions}>
            <a
              href="https://acolatse-vodzi-mvn.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.primaryButton}
            >
              Visit live website <span aria-hidden="true">↗</span>
            </a>

            <a
              href="https://github.com/princeatsus/acolatse-vodzi-mvn"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.secondaryButton}
            >
              Explore GitHub <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>

        <footer className={styles.footer}>
          <span>Prince Elesi</span>
          <Link href="/#projects">Back to portfolio ↑</Link>
        </footer>
      </div>
    </main>
  );
}
