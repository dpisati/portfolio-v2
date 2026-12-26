import { TaskBoard } from "./design-system/TaskBoard";
import system from "./design-system/system.module.scss";
import { EntryReveal } from "./EntryReveal";
import { ScrollCue } from "@/components/ScrollCue";
import { ToolSketch } from "@/components/ToolSketch";
import { ToolTags } from "@/components/projects/ToolTags";
import { DanielScene } from "@/components/DanielScene";
import sceneStyles from "@/components/DanielScene.module.scss";
import styles from "./Home.module.scss";
import { CursorGlow } from "@/components/CursorGlow";
import { ProjectPreviewCard } from "@/components";
import { ContactForm } from "@/components/ContactForm";
import { Posts } from "@/components/blog/Posts";
import { Projects } from "@/components/work/Projects";
import {
  about,
  baseURL,
  getProjects,
  home,
  person,
  projects as projectsPage,
  routes,
} from "@/resources";
import {
  Button,
  Column,
  Grid,
  Heading,
  Icon,
  Line,
  Meta,
  Row,
  Schema,
  Tag,
  Text,
} from "@once-ui-system/core";

export async function generateMetadata() {
  return Meta.generate({
    title: home.title,
    description: home.description,
    baseURL: baseURL,
    path: home.path,
    image: home.image,
  });
}

export default function Home() {
  const featuredProjects = getProjects().slice(0, home.selectedWork?.count ?? 2);

  return (
    <Column maxWidth="m" gap="128" paddingY="0" horizontal="center">
      <Schema
        as="webPage"
        baseURL={baseURL}
        path={home.path}
        title={home.title}
        description={home.description}
        image={`/api/og/generate?title=${encodeURIComponent(home.title)}`}
        author={{
          name: person.name,
          url: `${baseURL}${about.path}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />
      <Column fillWidth horizontal="center" gap="48" className="portfolio-intro">
        <CursorGlow page />
        <div className={sceneStyles.split + " " + sceneStyles.intro}>
          <Column className={styles.profile} gap="24" horizontal="start">
            <Text variant="heading-strong-m" onBackground="brand-medium">
              Hi, I’m {person.firstName}.
            </Text>
            <Heading as="h1" variant="display-strong-l">
              {home.headline}
            </Heading>
            <Text onBackground="neutral-weak" variant="body-default-l">
              {home.quickPitch}
            </Text>
            <div className={sceneStyles.heroActions}>
              {home.selectedWork?.display && <ScrollCue label="View my work" />}
              <Button
                id="about"
                data-border="rounded"
                href={about.path}
                variant="secondary"
                size="m"
                className={sceneStyles.aboutLink}
                suffixIcon="arrowRight"
              >
                A little about me
              </Button>
              {home.selectedWork?.display && (
                <ScrollCue />
              )}
            </div>
          </Column>
          <DanielScene scene="hero" />
        </div>
      </Column>
      {home.selectedWork?.display && (
        <Column id="selected-work" tabIndex={-1} className={styles.section} fillWidth gap="48" marginBottom="80">
          <Column className={styles.heading} fillWidth horizontal="center" gap="24">
            <EntryReveal fillWidth horizontal="center">
              <Heading as="h2" variant="display-strong-xs" wrap="balance" align="center">
                {home.selectedWork.title}
              </Heading>
            </EntryReveal>
            <EntryReveal fillWidth horizontal="center">
              <Text
                variant="body-default-l"
                onBackground="neutral-weak"
                align="center"
                wrap="balance"
                className={styles.highlights}
              >
                {home.selectedWork.description}
              </Text>
            </EntryReveal>
          </Column>
          <Grid className={styles.body} fillWidth columns="2" s={{ columns: 1 }} gap="32" paddingTop="24">
            {featuredProjects.map((project, index) => (
              <EntryReveal key={project.slug} delayMs={index * 100} fillWidth>
                <ProjectPreviewCard project={project} />
              </EntryReveal>
            ))}
          </Grid>
          <EntryReveal horizontal="center">
            <Button
              id="view-all-projects"
              data-border="rounded"
              href={projectsPage.path}
              variant="secondary"
              size="m"
              weight="default"
              arrowIcon
            >
              <Row gap="8" vertical="center" paddingRight="4">
                <Icon name="laptop" size="m" style={{ marginLeft: "-0.25rem" }} />
                {home.selectedWork.cta}
              </Row>
            </Button>
          </EntryReveal>
          <Row fillWidth paddingRight="128" paddingTop="128">
            <Line maxWidth={48} />
          </Row>
        </Column>
      )}
      <EntryReveal>
        <section className={system.split}>
          <div>
            <span className={system.kicker}>Interactive preview</span>
            <Heading as="h2" variant="display-strong-xs">Design system</Heading>
            <p>Try filtering the list or sorting by task. Explore the full example to see how I handle errors, empty results and keyboard navigation.</p>
            <Button href="/design-system" variant="secondary" suffixIcon="arrowRight">Explore components</Button>
          </div>
          <TaskBoard compact />
        </section>
      </EntryReveal>
      {home.philosophy?.display && (
        <Column id="how-i-think" tabIndex={-1} fillWidth gap="48" marginBottom="80">
          <Column className={styles.section} fillWidth horizontal="center" gap="48" paddingTop="48">
            <EntryReveal fillWidth horizontal="center">
              <Heading as="h2" variant="display-strong-xs" wrap="balance">
                {home.philosophy.title}
              </Heading>
            </EntryReveal>
            <Row className={styles.body} fillWidth gap="20" wrap paddingTop="48" s={{ direction: "column" }}>
              {home.philosophy.items.map((item) => (
                <EntryReveal
                  key={item.title}
                  flex={1}
                  style={{ minWidth: "240px" }}
                >
                  <Column
                    fillWidth
                    gap="24"
                    padding="24"
                    radius="l"
                    border="neutral-alpha-weak"
                    background="surface"
                    className="thinking-card"
                  >
                    <CursorGlow />
                    <Row gap="8" vertical="center">
                      <Icon className="thinking-icon" name={item.icon} onBackground="brand-medium" />
                      <Text variant="heading-strong-m">{item.title}</Text>
                    </Row>
                    <Text variant="body-default-s" onBackground="neutral-weak">
                      {item.description}
                    </Text>
                  </Column>
                </EntryReveal>
              ))}
            </Row>
          </Column>
          <Row fillWidth paddingLeft="128" horizontal="end" paddingTop="128">
            <Line maxWidth={48} />
          </Row>
        </Column>
      )}
      {home.designMindset?.display && (
        <div data-accent="cyan" style={{ display: "contents" }}>
          {/* Scope this section's accent tokens to cyan (global accent is red). */}
          <Column fillWidth gap="48" marginBottom="80">
            <Column className={styles.section} fillWidth gap="56" paddingTop="0">
              <EntryReveal fillWidth>
                <Column gap="16" maxWidth="s">
                  <Text
                    variant="label-default-s"
                    onBackground="brand-medium"
                    className="mindset-eyebrow"
                  >
                    {home.designMindset.eyebrow}
                  </Text>
                  <Heading
                    as="h2"
                    variant="display-strong-s"
                    wrap="balance"
                    className="mindset-title"
                  >
                    {home.designMindset.title}
                  </Heading>
                </Column>
              </EntryReveal>
              <Row fillWidth gap="64" s={{ direction: "column" }}>
                <EntryReveal flex={5} style={{ minWidth: "260px" }}>
                  <Column gap="32">
                    <Text
                      variant="heading-default-l"
                      wrap="balance"
                      onBackground="neutral-strong"
                      className="mindset-lead"
                    >
                      {home.designMindset.lead}
                    </Text>
                    <Row wrap gap="8">
                      {home.designMindset.concepts.map((concept) => (
                        <Tag key={concept} size="l" className="mindset-chip">
                          {concept}
                        </Tag>
                      ))}
                    </Row>
                  </Column>
                </EntryReveal>
                <EntryReveal flex={7} style={{ minWidth: "280px" }}>
                  <Column gap="24">
                    {home.designMindset.paragraphs.map((paragraph, index) => (
                      <Text key={index} variant="body-default-l" onBackground="neutral-weak">
                        {paragraph}
                      </Text>
                    ))}
                  </Column>
                </EntryReveal>
              </Row>
              <EntryReveal fillWidth>
                <Column fillWidth gap="20" padding="40" radius="l" className="mindset-closing">
                  <CursorGlow />
                  <div className="mindset-bar" />
                  <Text variant="heading-default-xl" wrap="balance" onBackground="neutral-strong">
                    {home.designMindset.closing}
                  </Text>
                </Column>
              </EntryReveal>
            </Column>
            <Row fillWidth paddingLeft="128" horizontal="end" paddingTop="128">
              <Line maxWidth={48} />
            </Row>
          </Column>
        </div>
      )}
      {home.collaboration?.display && (
        <Column fillWidth gap="48" marginBottom="80">
          <Column className={styles.section} fillWidth horizontal="center" gap="48">
            <EntryReveal fillWidth horizontal="center">
              <Heading as="h2" variant="display-strong-xs" wrap="balance">
                {home.collaboration.title}
              </Heading>
            </EntryReveal>
            <div className={sceneStyles.split + " " + sceneStyles.team}>
              <DanielScene scene="design" />
              <Column fillWidth gap="40">
                {home.collaboration.items.map((item) => (
                  <EntryReveal key={item.title} fillWidth>
                    <Column gap="8">
                      <Text variant="heading-strong-m">{item.title}</Text>
                      <Text variant="body-default-s" onBackground="neutral-weak">
                        {item.description}
                      </Text>
                    </Column>
                  </EntryReveal>
                ))}
              </Column>
            </div>
          </Column>
          <Row fillWidth paddingLeft="128" marginTop="80" horizontal="end">
            <Line maxWidth={48} />
          </Row>
        </Column>
      )}

      {home.toolkit?.display && (
        <Column fillWidth gap="48" marginBottom="0">
          <Column className={styles.section} fillWidth horizontal="center" gap="48">
            <EntryReveal fillWidth horizontal="center">
              <Heading as="h2" variant="display-strong-xs" wrap="balance">
                {home.toolkit.title}
              </Heading>
            </EntryReveal>
            <Text align="center" variant="body-default-m" onBackground="neutral-weak" className={styles.toolkitDescription}>
              {home.toolkit.description}
            </Text>
            <Row fillWidth gap="20" wrap s={{ direction: "column" }}>
              {home.toolkit.categories.map((category, index) => (
                <EntryReveal
                  key={category.title}
                  flex={1}
                  style={{ minWidth: "min(100%, 265px)" }}
                >
                  <Column fillWidth gap="20" padding="20" radius="l" border="neutral-alpha-weak">
                    <ToolSketch stage={index} />
                    <Text variant="heading-strong-m">{category.title}</Text>
                    <Text variant="body-default-s" onBackground="neutral-weak">{category.description}</Text>
                    <ToolTags tools={category.items} neutral />
                  </Column>
                </EntryReveal>
              ))}
            </Row>
          </Column>
          <Row fillWidth paddingRight="128" paddingTop="48">
            <Line maxWidth={48} />
          </Row>
        </Column>
      )}
      {/* <EntryReveal>
        <Projects range={[1, 1]} />
      </EntryReveal> */}

      {/* <Projects range={[2]} /> */}
      {/* <Mailchimp /> */}
      <EntryReveal>
        <ContactForm />
      </EntryReveal>
    </Column>
  );
}
