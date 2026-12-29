import { OpenProjectLink } from "@/components/projects/OpenProjectLink";
import { FiExternalLink } from "react-icons/fi";
import { MobileCardFocus } from "@/components/projects/MobileCardFocus";
import { ProjectPreviewCard } from "@/components";
import { about, baseURL, person, projects as projectsPage } from "@/resources";
import { getProjects } from "@/resources/projects";
import { Column, Grid, Heading, Meta, Schema, Text } from "@once-ui-system/core";
import styles from "./page.module.scss";

export async function generateMetadata() {
  return Meta.generate({
    title: projectsPage.title,
    description: projectsPage.description,
    baseURL: baseURL,
    image: `/api/og/generate?title=${encodeURIComponent(projectsPage.title)}`,
    path: projectsPage.path,
  });
}

export default function Projects() {
  const allProjects = getProjects();

  const personal = allProjects.filter(project => project.personal);

  return (
    <Column maxWidth="l" paddingTop="24" horizontal="center">
      <MobileCardFocus />
      <Schema
        as="webPage"
        baseURL={baseURL}
        path={projectsPage.path}
        title={projectsPage.title}
        description={projectsPage.description}
        image={`/api/og/generate?title=${encodeURIComponent(projectsPage.title)}`}
        author={{
          name: person.name,
          url: `${baseURL}${about.path}`,
          image: `${baseURL}${person.icon}`,
        }}
      />
      <Column maxWidth="s" horizontal="center" gap="16" marginBottom="xl">
        <Heading variant="display-strong-m" align="center">
          {projectsPage.title}
        </Heading>
        <Text variant="body-default-l" onBackground="neutral-weak" align="center" wrap="balance">
          Explore the products I’ve worked on with teams and three apps I built for everyday life.
        </Text>
      </Column>
      <Grid fillWidth columns="2" s={{ columns: 1 }} marginBottom="40" className={styles.grid}>
        {allProjects.filter(project => !project.personal).map((project, index) => (
          <ProjectPreviewCard key={project.slug} project={project} priority={index < 2} />
        ))}
      </Grid>
      <Column as="section" id="personal-projects" fillWidth gap="32" paddingTop="40">
        <Heading as="h2" variant="display-strong-s" align="center">Personal projects</Heading>
        <Grid fillWidth columns="2" s={{ columns: 1 }} marginBottom="40" className={styles.grid}>
          {personal.map(project => (
            <Column key={project.slug} fillWidth gap="12" className={styles.personal}>
              <ProjectPreviewCard project={project} />
              <div className={styles.actions}>
                {project.liveUrl && <OpenProjectLink href={project.liveUrl} title={project.title} />}
                <a data-spotlight="" href={project.url} aria-label={project.title + " on GitHub"}>GitHub <FiExternalLink size={16} aria-hidden="true" /></a>
              </div>
            </Column>
          ))}
        </Grid>
      </Column>
    </Column>
  );
}
