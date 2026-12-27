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
          Here’s a mix of work I’ve shared with different teams and two personal projects for keeping an eye on my dogs and planning meals. Pick a project to see how it came together.
        </Text>
      </Column>
      <Grid fillWidth columns="2" s={{ columns: 1 }} marginBottom="40" className={styles.grid}>
        {allProjects.map((project, index) => (
          <ProjectPreviewCard key={project.slug} project={project} priority={index < 2} />
        ))}
      </Grid>
    </Column>
  );
}
