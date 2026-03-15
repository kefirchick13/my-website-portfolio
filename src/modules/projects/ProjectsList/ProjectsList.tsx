import React from "react";
import { ProjectListItem } from "../ProjectListItem/ProjectListItem";
import { projects } from "../data";
import styles from "./ProjectsList.module.scss";


export function ProjectsList() {
  return (
    <section className={styles.projectsSection}>
      <h2 className={styles.projectsSectionTitle}>Projects.()</h2>
      <div className={styles.sliderTrack} role="list">
        {projects.map((project) => (
          <div key={project.id} className={styles.sliderItem} role="listitem">
            <ProjectListItem project={project} />
          </div>
        ))}
      </div>
    </section>
  );
}
