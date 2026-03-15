"use client";

import Image from "next/image";
import Link from "next/link";
import { AboutLayout } from "./components/AboutLayout/AboutLayout";
import { ProjectsList } from "../../modules/projects/ProjectsList/ProjectsList";
import { projects } from "../../modules/projects/data";
import styles from "./styles.module.scss";

export default function AboutPage() {
  return (
    <AboutLayout>
      <header className={styles.portfolioHeader}>
        <p className={styles.portfolioHeaderHello}>Hello, I am</p>
        <h1 className={styles.portfolioHeaderName}>
          <span>SAVELIY</span> <span>IVANOV</span>
        </h1>
        <p className={styles.portfolioHeaderSubtitle}>
          Frontend Developer • 5+ years • React • TypeScript • Tbilisi, Georgia
        </p>
      </header>
      <section id="about" className={styles.aboutSection}>
        <div className={styles.aboutHero}>
          <div className={styles.aboutHeroContent}>
            <p className={styles.aboutHeroGreeting}>Hello, I am</p>
            <div className={styles.aboutHeroName}>
              &lt; Saveliy
              <br />
              Ivanov /&gt;
            </div>
            <p className={styles.aboutHeroRole}>Frontend Developer</p>
            <div className={styles.aboutHeroStats}>
              <div className={styles.aboutHeroStat}>
                <span className={styles.aboutHeroStatNumber}>5</span>
                <span className={styles.aboutHeroStatLabel}>
                  YEARS OF
                  <br />
                  EXPERIENCE
                </span>
              </div>
              <div className={styles.aboutHeroStat}>
                <span className={styles.aboutHeroStatNumber}>10+</span>
                <span className={styles.aboutHeroStatLabel}>
                  PROJECTS COMPLETED
                  <br />
                  AROUND THE WORLD
                </span>
              </div>
            </div>
          </div>
          <div className={styles.aboutHeroAvatarWrap}>
            <div className={`${styles.aboutHeroAvatarOrb} ${styles.aboutHeroAvatarOrb1}`} aria-hidden>
              <img src="/assets/icons/react.svg" alt="" width={24} height={24} />
            </div>
            <div className={`${styles.aboutHeroAvatarOrb} ${styles.aboutHeroAvatarOrb2}`} aria-hidden>
              <img src="/assets/icons/nodedotjs.svg" alt="" width={24} height={24} />
            </div>
            <div className={`${styles.aboutHeroAvatarOrb} ${styles.aboutHeroAvatarOrb3}`} aria-hidden>
              <img src="/assets/icons/typescript.svg" alt="" width={24} height={24} />
            </div>
            <div className={styles.aboutHeroAvatar}>
              <Image
                src="/assets/images/person-comic-sticker.png"
                alt="Saveliy Ivanov"
                width={400}
                height={400}
                priority
                className={styles.aboutHeroAvatarImg}
              />
            </div>
          </div>
        </div>
        <div className={styles.aboutIntroRow}>
          <div className={styles.aboutIntroBlocks}>
            <div className={styles.aboutBlock}>
              <h3 className={styles.aboutBlockTitle}>about me.()</h3>
              <p className={styles.portfolioSectionText}>
                Freelance frontend developer with 5+ years of experience. I work remotely with
                startups and product teams worldwide, specializing in high-load multi-user
                applications and maintainable frontend architecture.
              </p>
            </div>
            <div className={styles.aboutBlock}>
              <h3 className={styles.aboutBlockTitle}>education.()</h3>
              <p className={styles.portfolioSectionText}>
                <strong>Saint Petersburg University of Technology and Design</strong>, Saint Petersburg — bachelor&apos;s degree.
                <br />
                Sep 2022 – Feb 2026. Design, information systems and programming.
              </p>
            </div>
            <div className={styles.aboutBlock}>
              <h3 className={styles.aboutBlockTitle}>what i offer.()</h3>
              <p className={styles.portfolioSectionText}>
                <strong>Full-Cycle Development.</strong> I don&apos;t just write code—I build complete products. I handle everything from frontend to backend to deployment, delivering a fully functional website.
                <br /><br />
                <strong>Built for Business.</strong> You get a resilient tool ready for launch. It&apos;s built to handle traffic spikes and provide a smooth experience for your customers from day one.
                <br /><br />
                <strong>Ownership &amp; Reliability.</strong> I take full responsibility for the entire chain, ensuring your project is stable, secure, and performs flawlessly.
              </p>
            </div>
            <div className={styles.aboutBlock}>
              <h3 className={styles.aboutBlockTitle}>how i work with clients.()</h3>
              <p className={styles.portfolioSectionText}>
                <strong>Clarity from the Start.</strong> We begin by thoroughly defining the project scope together, eliminating any misunderstandings before a line of code is written.
                <br /><br />
                <strong>Always in the Loop.</strong> I provide regular updates and am always available via Slack, Telegram, or Zoom. You see the progress as it happens.
                <br /><br />
                <strong>Your Peace of Mind.</strong> I care about more than just deadlines—I care about your confidence in the process and the final result.
              </p>
            </div>
            <div id="skills" className={styles.skillsSectionAnchor}>
          <div className={styles.skillsBlock}>
            <h3 className={styles.aboutBlockTitle}>languages.()</h3>
            <p className={styles.portfolioSectionText}>English, Russian.</p>
          </div>
          <div className={styles.skillsBlock}>
            <h3 className={styles.aboutBlockTitle}>skills.()</h3>
            <p className={styles.portfolioSectionText}>
              React, Redux / MobX / Zustand, TypeScript, JavaScript, HTML, CSS / Sass / SCSS,
              REST API, Git, Next.js, Vite, WebSocket, Docker, Node.js, GitHub, Storybook,
              Webpack, Nuxt.js, MongoDB, Go, PostgreSQL, Vue / Vuex / Pinia / Vue Router.
            </p>
          </div>
          <div className={styles.skillsIconsStrip}>
          {[
            { icon: "react", url: "https://react.dev" },
            { icon: "typescript", url: "https://www.typescriptlang.org" },
            { icon: "javascript", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
            { icon: "html5", url: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
            { icon: "css3", url: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
            { icon: "sass", url: "https://sass-lang.com" },
            { icon: "redux", url: "https://redux.js.org" },
            { icon: "nextdotjs", url: "https://nextjs.org" },
            { icon: "vite", url: "https://vitejs.dev" },
            { icon: "docker", url: "https://www.docker.com" },
            { icon: "nodedotjs", url: "https://nodejs.org" },
            { icon: "git", url: "https://git-scm.com" },
            { icon: "storybook", url: "https://storybook.js.org" },
            { icon: "webpack", url: "https://webpack.js.org" },
            { icon: "nuxtdotjs", url: "https://nuxt.com" },
            { icon: "mongodb", url: "https://www.mongodb.com" },
            { icon: "go", url: "https://go.dev" },
            { icon: "postgresql", url: "https://www.postgresql.org" },
            { icon: "vuedotjs", url: "https://vuejs.org" },
          ].map(({ icon, url }) => (
            <a
              key={icon}
              href={url}
              target="_blank"
              rel="noreferrer"
              className={styles.skillsIcon}
              title={icon.replace("dotjs", ".js").replace("dot", ".")}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/assets/icons/${icon}.svg`}
                alt=""
                width={56}
                height={56}
              />
            </a>
          ))}
          </div>
        </div>
          </div>
          <div className={styles.aboutIntroPhoto}>
            <Image
              src="/assets/images/Lego The Matrix.jpeg"
              alt="Lego developer"
              width={320}
              height={320}
              className={styles.aboutIntroPhotoImg}
            />
          </div>
        </div>
      </section>

      <section id="work-experience" className={styles.workExperienceSection}>
        <h2 className={styles.portfolioSectionTitle}>work-experience.()</h2>
        <div className={styles.timeline}>
          <div className={styles.timelineLine} aria-hidden />
          {projects.map((project, index) => (
            <article
              key={project.id}
              className={`${styles.timelineItem} ${index % 2 === 0 ? styles.timelineItemRight : styles.timelineItemLeft}`}
            >
              <div className={styles.timelineMarker} aria-hidden />
              <div className={styles.timelineCard}>
                <h3 className={styles.timelineCardTitle}>{project.title}</h3>
                <p className={styles.timelineCardText}>{project.shortDescription}</p>
                <Link
                  href={`projects/${project.slug}`}
                  target="_blank"
                  rel="noreferrer"
                  className={styles.timelineCardButton}
                >
                  Go to website
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="projects" className={styles.projectsSectionAnchor}>
        <ProjectsList />
      </section>

      <section id="contact" className={styles.contactSection}>
        <h2 className={styles.contactSectionTitle}>contact me.()</h2>
        <p className={styles.contactSectionText}>
          Tbilisi, Georgia. Feel free to reach out for collaboration, opportunities, or just to say hi.
        </p>
        <div className={styles.contactSectionActions}>
          <a
            href="mailto:saveliyivanov071@gmail.com"
            className={styles.contactSectionButton}
          >
            saveliyivanov071@gmail.com
          </a>
          <a
            href="tel:+995559548892"
            className={styles.contactSectionButton}
          >
            +995 (559) 54-88-92
          </a>
          <a
            href="https://t.me/SaintCityLover"
            target="_blank"
            rel="noreferrer"
            className={styles.contactSectionButton}
          >
            Telegram @saintCityLover
          </a>
        </div>
      </section>
    </AboutLayout>
  );
}
