import Image from "next/image";
import type { Project } from "@/resources/projects";
import styles from "./PhonePreview.module.scss";

export function PhonePreview({ project, priority, lead }: { project: Project; priority?: boolean; lead?: boolean }) {
  return (
    <div data-app={project.slug} className={styles.stage} style={{ backgroundColor: project.accentColor }}>
      {project.phonePreview?.map(({ file, alt, width, height }) => (
        <div className={styles.phone} key={file}>
          <Image
            src={`/images/projects/${project.slug}/${file}.webp`}
            alt={alt}
            width={width}
            height={height}
            sizes="(max-width: 768px) 24vw, 300px"
            priority={priority}
            fetchPriority={lead ? "high" : undefined}
          />
        </div>
      ))}
    </div>
  );
}
