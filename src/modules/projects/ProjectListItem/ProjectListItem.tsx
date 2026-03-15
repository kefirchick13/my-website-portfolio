import Link from "next/link";
import type { Project } from "../data";
import styles from "./ProjectListItem.module.scss";
import Image from "next/image";

type Props = {
  project: Project;
};

export function ProjectListItem({ project }: Props) {
  const content = (
    <>
      {project.images.length > 0 ? (
        <div className={styles.projectCardImageWrap}>
          <div className={styles.projectCardImageContainer}>
          <Image
            src={project.images[0]}
            alt={project.title}
            fill
            sizes="width: 100%; height: 100%;"
            className={styles.projectCardImage}
          />
          </div>
          <div className={styles.projectCardOverlay}>
            <span className={styles.projectCardTitleOverlay}>{project.title}</span>
          </div>
        </div>
      ) : (
        <div className={styles.projectCardBody}>
          <h3 className={styles.projectCardTitle}>{project.title}</h3>
          <p className={styles.projectCardDescription}>{project.description}</p>
          {(project.slug) && (
            <span className={styles.projectCardCta}>
              {project.slug ? "View details →" : "View project"}
            </span>
          )}
        </div>
      )}
    </>
  );

  const card = (
    <article className={styles.projectCard}>
      {content}
    </article>
  );

  if (project.slug) {
    return (
      <Link href={`/projects/${project.slug}`} className={styles.projectCardLinkWrap} data-custom-cursor prefetch={true}>
        {card}
      </Link>
    );
  }

  if (project.slug && project.slug.startsWith("http") || project.slug.startsWith("https")) {
    return (
      <Link
        href={project.slug}
        target="_blank"
        rel="noreferrer"
        className={styles.projectCardLinkWrap}
        data-custom-cursor
        prefetch={true}
      >
        {card}
      </Link>
    );
  }

  return card;
}
