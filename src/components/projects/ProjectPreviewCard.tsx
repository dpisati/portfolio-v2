import { CursorGlow } from "@/components/CursorGlow";
import Image from "next/image";
import styles from "./ProjectPreviewCard.module.scss";
import { ToolTags } from "@/components/projects/ToolTags";
import type { Project } from "@/resources/projects";
import { Card, Column, Heading, Media, Row, Text } from "@once-ui-system/core";

interface ProjectPreviewCardProps {
  project: Project;
  priority?: boolean;
  featured?: boolean;
}

const featuredTools: Record<string, string[]> = {
  syncaida: ["claude", "codex", "graphql", "react", "typescript", "tailwind"],
  proworkflow: ["figma", "react", "typescript", "graphql", "material-ui", "playwright"],
};

export function ProjectPreviewCard({ project, priority, featured }: ProjectPreviewCardProps) {
  const highlights = featured && featuredTools[project.slug];
  const cover = project.laptopPreview ? (
    <div className={styles.preview} style={{ background: project.accentColor }}>
      <div className={styles.laptop}>
        <Image
          src={project.coverImage}
          alt={`${project.title} cover`}
          priority={priority}
          width={1200}
          height={675}
          sizes="(max-width: 768px) 60vw, (max-width: 1100px) 30vw, 320px"
        />
      </div>
    </div>
  ) : (
    <Media
      priority={priority}
      sizes="(max-width: 768px) calc(90vw - 40px), (max-width: 1100px) 40vw, 496px"
      aspectRatio="16 / 9"
      objectFit="contain"
      alt={`${project.title} cover`}
      src={project.coverImage}
      style={{ background: project.accentColor, padding: project.fullBleedCover ? 0 : "20px" }}
    />
  );
  return (
    <Card
      href={`/projects/${project.slug}`}
      fillWidth
      direction="column"
      radius="l"
      border="neutral-alpha-weak"
      background="surface"
      overflow="hidden"
      transition="macro-medium"
      className={featured ? `project-preview ${styles.featured}` : "project-preview"}
    >
      <CursorGlow />
      {featured ? (
        <div className={styles.featuredCover}>
          {cover}
          <div aria-hidden="true" className={styles.overlay}>
            <span>Read case study <span>→</span></span>
          </div>
        </div>
      ) : cover}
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
          {featured && project.slug === "proworkflow"
            ? "I redesigned project planning as teams moved from ProWorkflow Classic to Nexus. I took the list, board and timeline from Figma prototypes to React."
            : project.summary}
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
        <Row paddingTop="4" gap="8" vertical="center" className={featured ? styles.touchLink : undefined}>
          <Text variant="label-strong-s" onBackground="brand-medium">
            Read case study
          </Text>
          <Text variant="label-strong-s" onBackground="brand-medium">
            →
          </Text>
        </Row>
      </Column>
    </Card>
  );
}
