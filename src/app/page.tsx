import { MobileCardFocus } from "@/components/projects/MobileCardFocus";
import type { Metadata } from "next";
import { ThinkingPath, ThinkingSketch } from "./ThinkingPath";
import { RevealSequence } from "./EntryReveal";
import { ScrollCue } from "@/components/ScrollCue";
import { ToolSketch } from "@/components/ToolSketch";
import { ToolTags } from "@/components/projects/ToolTags";
import { DanielScene } from "@/components/DanielScene";
import sceneStyles from "@/components/DanielScene.module.scss";
import styles from "./Home.module.scss";
import { CursorGlow } from "@/components/CursorGlow";
import { ProjectPreviewCard } from "@/components";
import { ContactForm } from "@/components/ContactForm";
import {
  about,
  baseURL,
  getProjects,
  home,
  person,
  projects as projectsPage,
} from "@/resources";
import {
  Button,
  Column,
  Flex,
  Grid,
  Heading,
  Icon,
  Row,
  Schema,
  Tag,
  Text,
} from "@once-ui-system/core";

const shareImage = {
  url: new URL(home.image, baseURL).href,
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "Daniel Pisati, UX Designer and Frontend Developer, with a 3D avatar and floating Figma, VS Code, Claude and Codex icons.",
};

export const metadata: Metadata = {
  title: home.title,
  description: home.description,
  alternates: { canonical: baseURL },
  openGraph: {
    type: "website",
    siteName: person.name,
    locale: "en_NZ",
    title: home.title,
    description: home.description,
    url: baseURL,
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title: home.title,
    description: home.description,
    images: [shareImage],
  },
};

export default function Home() {
  const featuredProjects = getProjects().slice(0, home.selectedWork?.count ?? 2);

  return (
    <Column className={styles.homeStack} maxWidth="m" gap="128" paddingY="0" horizontal="center">
      <RevealSequence />
      <MobileCardFocus />
      <Schema
        as="webPage"
        baseURL={baseURL}
        path={home.path}
        title={home.title}
        description={home.description}
        image={home.image}
        author={{
          name: person.name,
          url: `${baseURL}${about.path}`,
          image: `${baseURL}${person.icon}`,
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
                {...{ prefetch: false }}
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
        <Column id="selected-work" tabIndex={-1} className={styles.section} fillWidth gap="48">
          <Flex data-reveal="" fillWidth horizontal="center">
            <Heading as="h2" variant="display-strong-xs" wrap="balance" align="center">
              {home.selectedWork.title}
            </Heading>
          </Flex>
          <Flex className={styles.body} fillWidth horizontal="center" paddingTop="24">
            <Text
              variant="body-default-l"
              onBackground="neutral-medium"
              align="center"
              wrap="balance"
              className={styles.highlights}
            >
              {home.selectedWork.description}
            </Text>
          </Flex>
          <Grid className={styles.body} style={{ gridAutoRows: "1fr" }} fillWidth columns="2" s={{ columns: 1 }} gap="32" paddingTop="24">
            {featuredProjects.map((project) => (
              <Flex data-reveal="" key={project.slug} fillWidth>
                <ProjectPreviewCard project={project} featured />
              </Flex>
            ))}
          </Grid>
          <Flex data-reveal="" fillWidth horizontal="center">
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
          </Flex>
        </Column>
      )}
      {home.philosophy?.display && (
        <Column id="how-i-think" tabIndex={-1} fillWidth gap="48" marginBottom="80">
          <Column className={styles.section} fillWidth horizontal="center" gap="48">
            <Column data-reveal="" fillWidth horizontal="center" gap="16" className={styles.thinkingIntro}>
              <Heading as="h2" variant="display-strong-xs" wrap="balance">
                {home.philosophy.title}
              </Heading>
              <Text variant="body-default-l" onBackground="neutral-medium">
                {home.philosophy.description}
              </Text>
            </Column>
            <div className={styles.thinkingLoop}>
              <ThinkingPath />
              {home.philosophy.items.map((item, index) => (
                <Flex data-reveal="" fillWidth
                  key={item.title}
                  className={styles.thinkingStep}
                >
                  <div className="thinking-plane">
                    <svg data-sparks="" aria-hidden="true" />
                    <Column
                      fillWidth
                      radius="l"
                      border="neutral-alpha-weak"
                      background="surface"
                      className="thinking-card"
                    >
                      <button type="button" data-step={index} className={styles.launchArrow}
                        aria-label={`Start the arrow from ${item.title}`} />
                      <CursorGlow tilt />
                      <Row className="thinking-heading" gap="8" vertical="center">
                        <ThinkingSketch step={index} />
                        <Text variant="heading-strong-m">{item.title}</Text>
                      </Row>
                      <Text variant="body-default-s" onBackground="neutral-weak">
                        {item.description}
                      </Text>
                    </Column>
                  </div>
                </Flex>
              ))}
            </div>
          </Column>
          <Row fillWidth horizontal="center" paddingTop="128">
            <hr className="section-divider" />
          </Row>
        </Column>
      )}
      {home.designMindset?.display && (
        <div data-accent="cyan" style={{ display: "contents" }}>
          {/* Scope this section's accent tokens to cyan (global accent is red). */}
          <Column fillWidth gap="48" marginBottom="80">
            <Column className={styles.section} fillWidth gap="56" paddingTop="0">
              <Flex fillWidth>
                <Column gap="16" maxWidth="s">
                  <Text
                    variant="label-default-s"
                    onBackground="brand-medium"
                    data-reveal="" className="mindset-eyebrow"
                  >
                    {home.designMindset.eyebrow}
                  </Text>
                  <Heading
                    as="h2"
                    variant="display-strong-s"
                    wrap="balance"
                    data-reveal="" className="mindset-title"
                  >
                    {home.designMindset.title}
                  </Heading>
                </Column>
              </Flex>
              <div className={styles.mindsetBody}>
                <Text
                  variant="heading-default-l"
                  wrap="balance"
                  onBackground="neutral-strong"
                  data-reveal="" className="mindset-lead"
                >
                  {home.designMindset.lead}
                </Text>
                {home.designMindset.paragraphs.map((paragraph, index) => (
                  <Text data-reveal="" key={index} variant="body-default-l" onBackground="neutral-medium">
                    {paragraph}
                  </Text>
                ))}
                <Row data-reveal="" wrap gap="8" className={styles.mindsetConcepts}>
                  {home.designMindset.concepts.map((concept) => (
                    <Tag key={concept} size="l" className="mindset-chip">
                      {concept}
                    </Tag>
                  ))}
                </Row>
              </div>
              <Flex data-reveal="" fillWidth>
                <Column fillWidth horizontal="center" vertical="center" radius="l" className="mindset-closing">
                  <CursorGlow><span className="edge-halo" /></CursorGlow>
                  <Text align="center" variant="heading-default-xl" wrap="balance" onBackground="neutral-strong">
                    {home.designMindset.closing}
                  </Text>
                </Column>
              </Flex>
            </Column>
            <Row fillWidth horizontal="center" paddingTop="128">
              <hr className="section-divider" />
            </Row>
          </Column>
        </div>
      )}
      {home.collaboration?.display && (
        <Column fillWidth gap="48" marginBottom="80">
          <Column id="collaboration" className={styles.teamSection} fillWidth horizontal="center">
            <Flex data-reveal="" fillWidth horizontal="center">
              <Heading as="h2" variant="display-strong-xs" wrap="balance">
                {home.collaboration.title}
              </Heading>
            </Flex>
            <div className={sceneStyles.split + " " + sceneStyles.team}>
              <DanielScene scene="design" />
              <Column fillWidth gap="48" className={styles.teamItems}>
                {home.collaboration.items.map((item) => (
                  <Flex data-reveal="" key={item.title} fillWidth>
                    <Column gap="8">
                      <Text variant="heading-strong-m">{item.title}</Text>
                      <Text variant="body-default-s" onBackground="neutral-weak">
                        {item.description}
                      </Text>
                    </Column>
                  </Flex>
                ))}
              </Column>
            </div>
            <p data-reveal="" className={styles.teamClosing}>
              {home.collaboration.closing}
            </p>
          </Column>
          <Row fillWidth marginTop="80" horizontal="center">
            <hr className="section-divider" />
          </Row>
        </Column>
      )}

      {home.toolkit?.display && (
        <Column fillWidth gap="48" marginBottom="0">
          <Column id="toolkit" className={styles.section} fillWidth horizontal="center" gap="48">
            <Flex data-reveal="" fillWidth horizontal="center">
              <Heading as="h2" variant="display-strong-xs" wrap="balance">
                {home.toolkit.title}
              </Heading>
            </Flex>
            <Text align="center" variant="body-default-l" onBackground="neutral-medium" data-reveal="" className={styles.toolkitDescription}>
              {home.toolkit.description}
            </Text>
            <Row className={styles.toolGrid} fillWidth gap="20" wrap s={{ direction: "column" }}>
              {home.toolkit.categories.map((category, index) => (
                <Flex data-reveal="" fillWidth
                  key={category.title} data-mobile-card=""
                  flex={1}
                  style={{ minWidth: "min(100%, 265px)" }}
                >
                  <Column fillWidth gap="20" padding="20" radius="l" border="neutral-alpha-weak">
                    <Text as="h3" align="center" className={styles.toolTitle} data-stage={index} variant="heading-strong-m">
                      {category.title}
                    </Text>
                    <ToolSketch stage={index} />
                    <Text variant="body-default-m" onBackground="neutral-medium" marginBottom="12">
                      {category.description}
                    </Text>
                    <div className={styles.toolRows}>
                      <ToolTags tools={category.items.slice(0, -2)} neutral />
                      <ToolTags tools={category.items.slice(-2)} neutral />
                    </div>
                  </Column>
                </Flex>
              ))}
            </Row>
          </Column>
          <Row fillWidth horizontal="center" paddingTop="48">
            <hr className="section-divider" />
          </Row>
        </Column>
      )}
      <Flex className={styles.contactFrame} fillWidth vertical="center">
        <ContactForm />
      </Flex>
    </Column>
  );
}
