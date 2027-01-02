import { ProjectTransition } from "../PageTransition";
import { PreloadImage } from "@/components/media/PreloadImage";
import { PhonePreview } from "./PhonePreview";
import { CursorGlow } from "@/components/CursorGlow";
import Image from "next/image";
import styles from "./ProjectPreviewCard.module.scss";
import { ToolTags } from "@/components/projects/ToolTags";
import type { Project } from "@/resources/projects";
import { Card, Column, Heading, Media, Row, Text } from "@once-ui-system/core";

interface ProjectPreviewCardProps {
  project: Project;
  priority?: boolean;
  /** The first card on the page, whose cover is fetched before anything else. */
  lead?: boolean;
  featured?: boolean;
}

const coverSizes = "(max-width: 768px) calc(90vw - 40px), (max-width: 1100px) 40vw, 496px";

const featuredTools: Record<string, string[]> = {
  syncaida: ["claude", "codex", "graphql", "react", "typescript", "tailwind"],
  proworkflow: ["figma", "react", "typescript", "graphql", "material-ui", "playwright"],
};

export function ProjectPreviewCard({ project, priority, lead, featured }: ProjectPreviewCardProps) {
  const highlights = featured && featuredTools[project.slug];
  const cover = project.phonePreview ? (
    <PhonePreview project={project} priority={priority} lead={lead} />
  ) : project.laptopPreview ? (
    <div className={styles.preview} style={{ background: project.accentColor }}>
      <div className={styles.laptop}>
        <Image
          src={project.coverImage}
          alt={`${project.title} cover`}
          priority={priority}
          fetchPriority={lead ? "high" : undefined}
          width={1200}
          height={675}
          sizes="(max-width: 768px) 60vw, (max-width: 1100px) 30vw, 320px"
        />
      </div>
    </div>
  ) : (
    <>
      {lead && <PreloadImage src={project.coverImage} sizes={coverSizes} />}
      <Media
        priority={priority}
        sizes={coverSizes}
        aspectRatio="16 / 9"
        objectFit="contain"
        alt={`${project.title} cover`}
        src={project.coverImage}
        style={{ background: project.accentColor, padding: project.fullBleedCover ? 0 : "20px" }}
      />
    </>
  );
  return (
    <Card
      data-mobile-card=""
      href={`/projects/${project.slug}`}
      fillWidth
      direction="column"
      radius="l"
      border="neutral-alpha-weak"
      background="surface"
      overflow="hidden"
      transition="macro-medium"
      className={`project-preview ${styles.card}`}
    >
      <CursorGlow />
      <div className={styles.cover}>
        <ProjectTransition slug={project.slug}>{cover}</ProjectTransition>
        <div data-case-hint="" className={styles.overlay}>
          <span data-spotlight="solid">Read case study <span aria-hidden="true">→</span></span>
        </div>
      </div>
      <Column fillWidth gap="12" padding="24" className={featured ? styles.featuredBody : undefined}>
        <Row fillWidth gap="8" vertical="center" horizontal="between" wrap>
          <Heading as="h2" variant="heading-strong-l">
            {project.title}
          </Heading>
          <Text variant="label-default-s" onBackground="neutral-weak">
            {project.timeframe}
          </Text>
        </Row>
        <Text variant="label-default-s" onBackground="brand-weak">
          {project.role}
        </Text>
        <Text variant="body-default-s" onBackground="neutral-weak" wrap="balance">
          {project.summary}
        </Text>
        {highlights ? (
          <Column gap="8" paddingTop="8" className={styles.featuredTools}>
            <ToolTags tools={highlights.slice(0, 3)} size="s" />
            <ToolTags tools={highlights.slice(3)} size="s" />
          </Column>
        ) : (
          <Row paddingTop="8">
            <ToolTags tools={[...project.technologies, ...project.designTools]} size="s" />
          </Row>
        )}
      </Column>
    </Card>
  );
}
