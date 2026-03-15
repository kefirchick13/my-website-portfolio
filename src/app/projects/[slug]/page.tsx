import Link from "next/link";
import { notFound } from "next/navigation";
import { PhotoGroupViewer } from "../../../ui";
import { projects } from "../../../modules/projects/data";
import styles from "./page.module.scss";

type Props = {
  params: Promise<{ slug: string }>;
};


export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) notFound();

  return (
    <article className={styles.projectPage}>
      <Link href="/main#projects" className={styles.backLink}>
        ← Back to projects
      </Link>

      <h1 className={styles.title}>{project.title}</h1>

      {project.images.length > 0 && (
        <section className={styles.gallery}>
          <PhotoGroupViewer
            images={project.images}
            altPrefix={project.title}
            sizes="(max-width: 720px) 100vw, 420px"
          />
        </section>
      )}

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>About the project</h2>
        <p className={styles.description}>{project.description}</p>
        {project.websiteUrl && (
          <a
            href={project.websiteUrl}
            target="_blank"
            rel="noreferrer"
            className={styles.websiteLink}
          >
            Visit website →
          </a>
        )}
      </section>

      {project.stack.length > 0 && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Stack</h2>
          <ul className={styles.stackList}>
            {project.stack.map((tech) => (
              <li key={tech} className={styles.stackTag}>
                {tech}
              </li>
            ))}
          </ul>
        </section>
      )}

      {project.tasks.length > 0 && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>My tasks</h2>
          <ul className={styles.tasksList}>
            {project.tasks.map((task, i) => (
              <li key={i} className={styles.taskItem}>
                {task}
              </li>
            ))}
          </ul>
        </section>
      )}
    </article>
  );
}
