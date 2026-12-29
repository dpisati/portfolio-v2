import Image from "next/image";
import { LocalTime } from "@/components/about/LocalTime";
import { DanielScene } from "@/components/DanielScene";
import { SkillTip } from "@/components/about/SkillTip";
import { FiGitBranch, FiSliders, FiCheckSquare } from "react-icons/fi";
import Link from "next/link";
import SkillIcon from "@/components/SkillIcon";
import TableOfContents from "@/components/about/TableOfContents";
import styles from "@/components/about/about.module.scss";
import { RevealSequence } from "../EntryReveal";
import { CareerProgress } from "@/components/about/CareerProgress";
import { ProjectScreens } from "@/components/about/ProjectScreens";
import { about, baseURL, person, social } from "@/resources";
import { getProject } from "@/resources/projects";
import { ToolTags } from "@/components/projects/ToolTags";
import {
  Button,
  Column,
  Heading,
  Icon,
  IconButton,
  Meta,
  Row,
  Schema,
  Tag,
  Text,
} from "@once-ui-system/core";
import React from "react";

const agentSkills = [
  { title: "Claude", src: "/images/tools/claude.svg", description: "Claude is an AI assistant. I use it to explore different ways an interface could work before settling on a design." },
  { title: "Codex", src: "/images/tools/codex.svg", description: "Codex is a coding agent. I use it to turn ideas into working changes I can try in the app." },
  { title: "MCP", src: "/images/tools/mcp.svg", description: "Model Context Protocol connects AI assistants to tools and data so they can work with the project’s actual context." },
  { title: "Agent harness & skills", icon: FiSliders, description: "I use a harness to set an agent’s tools, limits and checks. Skills give it reusable instructions for recurring tasks like reviewing an interface." },
  { title: "Multi-agent coordination", icon: FiGitBranch, description: "I divide a larger task between agents so independent parts can progress together, then check how they fit." },
  { title: "Code & UI review", icon: FiCheckSquare, description: "I use automated checks and try the finished flow in the browser to catch differences between the design and the working interface." },
];

export async function generateMetadata() {
  return Meta.generate({
    title: about.title,
    description: about.description,
    baseURL: baseURL,
    image: `/api/og/generate?title=${encodeURIComponent(about.title)}`,
    path: about.path,
  });
}

// Lead each carousel with four distinct views for the inline previews.
const featuredScreens: Record<string, string[]> = {
  syncaida: ["current-workboard-table.webp", "current-task.webp", "current-builder.webp", "syncaida-now.webp"],
  phocas: ["sales-summary.png", "company-performance.png", "chart-settings.png", "conditional-formatting.png"],
  proworkflow: ["File8.png", "File9.png", "File10.png", "nexus-mobile.png"],
  "urban-intelligence": ["01_A.png", "02_A.png", "03_A.png", "03.png"],
};

const screenCaptions: Record<string, string> = {
  "intelligent-table": "Desk assembly · AI-generated illustration",
  aecom: "AutoCAD drafting · AI-generated illustration",
  phocas: "Product examples from Phocas Software’s documentation",
};

function screensFor(slug: string) {
  const project = getProject(slug);
  if (project) {
    const pairs = project.beforeAfter ?? [];
    const excluded = new Set(pairs.map(item => item.before));
    const featured = new Set(featuredScreens[slug]);
    const priority = (src: string) => Number(featured.has(src.split("/").pop() ?? ""));
    return [
      ...pairs.map(item => ({ src: item.after, alt: item.description + " — after" })),
      { src: project.coverImage, alt: project.title + " overview" },
      ...(project.gallery ?? []).map(({ src, alt, sourceUrl, sourceLabel }) => ({ src, alt, sourceUrl, sourceLabel })),
    ].filter(({ src }) => {
      if (excluded.has(src)) return false;
      excluded.add(src);
      return true;
    }).sort((a, b) => priority(b.src) - priority(a.src));
  }
  if (slug === "joinery-scene") return [
    { src: "/images/projects/joinery-scene-main.png", alt: "Cabinet design in CAD" },
    { src: "/images/projects/mkt/joinery-scene/js-1.png", alt: "Joinery Scene stationery and charts" },
  ];
  if (slug === "intelligent-table") return [{
    src: "/images/projects/intelligent-table-illustration.webp",
    alt: "Illustrative reconstruction of a desk assembly in an Autodesk Inventor-style workspace, with the oak top lifted above the frame and drawer.",
  }];
  if (slug === "aecom") return [{
    src: "/images/projects/aecom-drafting-illustration.webp",
    alt: "AI-generated illustration of a geological cross-section with rock layers and boreholes in an AutoCAD-style workspace.",
  }];
  if (slug === "promob") return [
    { src: "/images/projects/promob-main.png", alt: "Kitchen plan and interior render" },
  ];
  return [];
}

export default function About() {
  const structure = [
    {
      title: about.intro.title,
      display: about.intro.display,
      items: [],
    },
    {
      title: about.work.title,
      display: about.work.display,
      items: about.work.experiences.map((experience) => experience.company),
    },
    {
      title: about.studies.title,
      display: about.studies.display,
      items: about.studies.institutions.map((institution) => institution.name),
    },
    {
      title: about.technical.title,
      display: about.technical.display,
      items: about.technical.skills.map((skill) => skill.title),
    },
  ];
  return (
    <Column maxWidth="m">
      <RevealSequence />
      <Schema
        as="webPage"
        baseURL={baseURL}
        title={about.title}
        description={about.description}
        path={about.path}
        image={`/api/og/generate?title=${encodeURIComponent(about.title)}`}
        author={{
          name: person.name,
          url: `${baseURL}${about.path}`,
          image: `${baseURL}${person.icon}`,
        }}
      />
      {about.tableOfContent.display && (
        <Column
          className={styles.contents}
          left="0"
          style={{ top: "50%", transform: "translateY(-50%)" }}
          position="fixed"
          paddingLeft="24"
          gap="32"
          s={{ hide: true }}
        >
          <TableOfContents structure={structure} about={about} />
        </Column>
      )}
      <Row fillWidth s={{ direction: "column" }} horizontal="center">
        {about.avatar.display && (
          <Column
            className={styles.portrait}
            fitHeight
            minWidth="160"
            paddingX="l"
            paddingBottom="xl"
            gap="m"
            flex={3}
            horizontal="center"
          >
            <DanielScene scene="hero" />
            <Column data-reveal="" horizontal="center" gap="m">
              <Row gap="8" vertical="center">
                <Icon onBackground="accent-weak" name="globe" />
                New Zealand
              </Row>
              <Text variant="body-default-s" onBackground="neutral-weak">
                <LocalTime timeZone={person.location} />
              </Text>
              {person.languages && person.languages.length > 0 && (
                <Row wrap gap="8" horizontal="center">
                  {person.languages.map((language, index) => (
                    <Tag key={index} size="l">
                      {language}
                    </Tag>
                  ))}
                </Row>
              )}
            </Column>
          </Column>
        )}
        <Column className={styles.aboutContent} flex={9} paddingBottom="128">
          <Column
            className={styles.identity} data-reveal=""
            id={about.intro.title}
            fillWidth
            minHeight="160"
            vertical="center"
            marginBottom="32"
          >
            {about.calendar.display && (
              <Row
                fitWidth
                border="brand-alpha-medium"
                background="brand-alpha-weak"
                radius="full"
                padding="4"
                gap="8"
                marginBottom="m"
                vertical="center"
                className={styles.blockAlign}
                style={{
                  backdropFilter: "blur(var(--static-space-1))",
                }}
              >
                <Icon paddingLeft="12" name="calendar" onBackground="brand-weak" />
                <Row paddingX="8">Schedule a call</Row>
                <IconButton
                  href={about.calendar.link}
                  data-border="rounded"
                  variant="secondary"
                  icon="chevronRight"
                />
              </Row>
            )}
            <Heading className={styles.textAlign} variant="display-strong-xl">
              {person.name}
            </Heading>
            <Text
              className={styles.textAlign}
              variant="display-default-xs"
              onBackground="neutral-weak"
            >
              {person.role}
            </Text>
            {social.length > 0 && (
              <Row
                className={styles.blockAlign}
                paddingTop="20"
                paddingBottom="8"
                gap="8"
                wrap
                horizontal="center"
                fitWidth
                data-border="rounded"
              >
                {social.map(
                  (item) =>
                    item.link && (
                      <React.Fragment key={item.name}>
                        <Row s={{ hide: true }}>
                          <Button data-spotlight=""
                            key={item.name}
                            href={item.link}
                            prefixIcon={item.icon}
                            label={item.name}
                            size="s"
                            weight="default"
                            variant="secondary"
                            target="_blank"
                          />
                        </Row>
                        <Row hide s={{ hide: false }}>
                          <IconButton
                            size="l"
                            key={`${item.name}-icon`}
                            href={item.link}
                            icon={item.icon}
                            variant="secondary"
                            target="_blank"
                          />
                        </Row>
                      </React.Fragment>
                    ),
                )}
              </Row>
            )}
          </Column>

          {about.intro.display && (
            <Column data-reveal="" className={styles.bio} textVariant="body-default-l" fillWidth gap="m" marginBottom="xl">
              {about.intro.description}
            </Column>
          )}

          {about.work.display && (
            <>
              <Heading data-reveal="" as="h2" id={about.work.title} variant="display-strong-s" marginBottom="32">
                {about.work.title}
              </Heading>
              <Column fillWidth marginBottom="48" className={styles.timeline}>
                <CareerProgress />
                {about.work.experiences.map((experience) => {
                  const projectHref = experience.slug && getProject(experience.slug)
                    ? `/projects/${experience.slug}` : undefined;
                  return (
                    <div className={styles.stop} key={experience.company}>
                      <span data-year="" aria-hidden="true" className={styles.year}>
                        <span>{experience.timeframe.match(/\d{4}/)?.[0]}</span>
                      </span>
                      <p className={styles.milestone}>{experience.milestone}</p>
                      <Column fillWidth className={styles.experience}>
                        <div className={styles.employer}>
                          <Text data-reveal="" id={experience.company} variant="heading-strong-l">
                            {experience.company}
                          </Text>
                          <Text data-reveal="" className={styles.dates} variant="body-default-s" onBackground="neutral-weak">
                            {experience.timeframe}
                          </Text>
                          <Text data-reveal="" className={styles.jobTitle} variant="body-default-s" onBackground="brand-weak">
                            {experience.role}
                          </Text>
                          {projectHref && (
                            <Link className={styles.caseLink} href={projectHref}
                              aria-label={`View case study for ${experience.company}`}>
                              <span data-spotlight="solid" data-reveal="">View case study <span aria-hidden="true">→</span></span>
                            </Link>
                          )}
                        </div>
                        <Column data-reveal="" as="div" gap="16">
                          {experience.achievements.map(
                            (achievement: React.ReactNode, index: number) => (
                              <Text
                                as="div"
                                variant="body-default-m"
                                key={`${experience.company}-${index}`}
                              >
                                {achievement}
                              </Text>
                            ),
                          )}
                        </Column>
                        {experience.slug && (
                          <ProjectScreens
                            company={experience.company}
                            images={screensFor(experience.slug)}
                            caption={screenCaptions[experience.slug]}
                            projectHref={projectHref}
                          />
                        )}
                        {experience.tools && experience.tools.length > 0 && (
                          <Row data-reveal="" wrap gap="8" paddingTop="16" paddingLeft="4">
                            <ToolTags tools={experience.tools} size="l" />
                          </Row>
                        )}
                      </Column>
                    </div>
                  );
                })}
              </Column>
            </>
          )}

          {about.studies.display && (
            <>
              <Heading
                data-reveal="" as="h2"
                id={about.studies.title}
                variant="display-strong-s"
                marginBottom="m"
                marginTop="48"
              >
                <span id="Studies">{about.studies.title}</span>
              </Heading>
              <Column fillWidth gap="40" marginBottom="40">
                {about.studies.institutions.map((study) => (
                  <Column data-reveal="" key={study.name} fillWidth className={styles.experience}>
                    <div className={styles.studyHeading}>
                      <Image src={study.logo} width={32} height={32} alt="" unoptimized />
                      <div className={styles.employer}>
                        <Text id={study.name} variant="heading-strong-l">
                          {study.institution}
                        </Text>
                        <Text className={styles.dates} variant="body-default-s" onBackground="neutral-weak">
                          {study.location && <span className={styles.studyDetail}>{study.location}<br /></span>}{study.timeframe}
                        </Text>
                        <Text className={styles.jobTitle} variant="body-default-s" onBackground="brand-weak">
                          {study.shortName ? (
                            <>
                              <span className={styles.studyDetail}>{study.name}</span>
                              <abbr className={styles.shortName} title={study.name}>{study.shortName}</abbr>
                            </>
                          ) : study.name}
                        </Text>
                      </div>
                    </div>
                    <Text as="div" variant="body-default-m">{study.description}</Text>
                  </Column>
                ))}
              </Column>
            </>
          )}

          {about.technical.display && (
            <>
              <Heading
                data-reveal="" as="h2"
                id={about.technical.title}
                variant="display-strong-s"
                marginBottom="40"
                marginTop="48"
              >
                {about.technical.title}
              </Heading>
              <Column data-reveal="" fillWidth gap="16" marginBottom="64">
                <Heading as="h3" variant="heading-strong-m">
                  Working with AI agents
                </Heading>
                <Text variant="body-default-m" onBackground="neutral-weak">
                  I use Claude and Codex to try out ideas in a working interface. I set up the
                  tools, checks and reusable skills for each agent, connect them to project context
                  through MCP (Model Context Protocol), and split up the work. Then I read the code
                  and try the whole flow myself.
                </Text>
                <ul className={styles.agentSkills}>
                  {agentSkills.map(({ title, src, description, icon: Symbol }) => (
                    <SkillTip key={title} title={title} description={description}>
                      <span className={styles.skillSlot} aria-hidden>
                        {Symbol ? (
                          <Symbol size={28} />
                        ) : (
                          <span className={styles.mark} style={{ maskImage: "url(" + src + ")" }} />
                        )}
                      </span>
                      <Text variant="body-default-m" wrap="balance" align="center">
                        {title}
                      </Text>
                    </SkillTip>
                  ))}
                </ul>
              </Column>
              <Heading data-reveal="" as="h3" variant="heading-strong-m" marginBottom="24">
                Design & development
              </Heading>
              <ul data-reveal="" className={styles.developmentSkills}>
                {about.technical.skills.map(({ title, src, description }) => (
                  <SkillTip key={title} title={title} description={description}>
                    <SkillIcon title={title} src={src} />
                    <Text variant="body-default-m" align="center" wrap="balance">
                      {title}
                    </Text>
                  </SkillTip>
                ))}
              </ul>
            </>
          )}
        </Column>
      </Row>
    </Column>
  );
}
