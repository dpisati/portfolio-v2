import { PortfolioSeo, pageMetadata } from "@/components/PortfolioSeo";
import { ProjectTransition } from "@/components/PageTransition";
import { PreloadImage } from "@/components/media/PreloadImage";
import { PhonePreview } from "@/components/projects/PhonePreview";
import { OpenProjectLink } from "@/components/projects/OpenProjectLink";
import { BeforeAndAfter, EnlargeableMedia, ScrollToHash, ToolTags } from "@/components";
import { person, projects as projectsPage } from "@/resources";
import { type Project, getProject, getProjects } from "@/resources/projects";
import {
  Column,
  Flex,
  Grid,
  Heading,
  Media,
  Row,
  SmartLink,
  Tag,
  Text,
} from "@once-ui-system/core";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import styles from "./page.module.scss";

// 1200×630 JPEG, the size and format that link previews handle best.
const shareImage = (slug: string) => `/images/og/projects/${slug}.jpg`;
const heroSizes = "(max-width: 1200px) 100vw, 1200px";

export const dynamicParams = false;

export async function generateStaticParams(): Promise<{ slug: string }[]> {
  return getProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  return pageMetadata({
    title: `${project.title} | ${project.role} | ${person.name}`,
    description: project.summary,
    image: shareImage(project.slug),
    imageAlt: `${project.title}, a project by ${person.name}`,
    path: `${projectsPage.path}/${project.slug}`,
  });
}

function BackToProjects() {
  return (
    <Link scroll={false} data-spotlight="" href={projectsPage.path} className={styles.backButton}>
      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 12H4m7-7-7 7 7 7" />
      </svg>
      Back to all projects
    </Link>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  if (!project.url) return null;
  return (
    <Row vertical="center" className={project.liveUrl ? styles.projectLinks : undefined}>
      {project.liveUrl && (
        <OpenProjectLink href={project.liveUrl} title={project.title} />
      )}
      <SmartLink href={project.url} suffixIcon="arrowUpRightFromSquare">
        <Text variant="body-default-m">{project.personal ? <><span className={styles.githubPrefix}>View on </span>GitHub</> : "Visit website"}</Text>
      </SmartLink>
    </Row>
  );
}

function Bullet() {
  return <Flex minWidth="8" height="8" radius="full" background="brand-strong" marginTop="8" />;
}

function BulletList({ items }: { items: string[] }) {
  return (
    <Column gap="16">
      {items.map((item, i) => (
        <Row key={i} gap="12" vertical="start">
          <Bullet />
          <Text variant="body-default-m" onBackground="neutral-weak">
            {item}
          </Text>
        </Row>
      ))}
    </Column>
  );
}

function Section({
  id,
  title,
  children,
}: {
  id?: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Column id={id} maxWidth="s" fillWidth gap="24">
      <Heading as="h2" variant="heading-strong-l">
        {title}
      </Heading>
      {children}
    </Column>
  );
}

export default async function ProjectCaseStudy({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project: Project | undefined = getProject(slug);

  if (!project) {
    notFound();
  }

  return (
    <Column as="section" maxWidth="l" horizontal="center" gap="xl" paddingTop="12">
      <PortfolioSeo path={`/projects/${project.slug}`} title={project.title} description={project.summary} image={shareImage(project.slug)} />

      {/* Header */}
      <Column fillWidth horizontal="center" align="center" gap="16">
        <div className={styles.projectNav}>
          <BackToProjects />
          <Text variant="label-default-s" onBackground="neutral-weak">
            {project.timeframe}
          </Text>
        </div>
        <Column maxWidth="s" horizontal="center" align="center" gap="16">
          <Heading variant="display-strong-m" align="center" wrap="balance">
            {project.title}
          </Heading>
          <Text variant="body-default-l" onBackground="neutral-weak" align="center" wrap="balance">
            {project.tagline}
          </Text>
        </Column>
      </Column>

      {/* Hero */}
      {!project.phonePreview && <PreloadImage src={project.coverImage} sizes={heroSizes} />}
      <ProjectTransition slug={project.slug}>
        {project.phonePreview ? <PhonePreview project={project} priority lead /> : <Media
          priority
          sizes={heroSizes}
          aspectRatio="16 / 9"
          radius="l"
          objectFit={project.fullBleedCover ? "cover" : "contain"}
          alt={`${project.title} cover`}
          src={project.coverImage}
          className={project.fullBleedCover ? undefined : styles.hero}
          style={project.fullBleedCover ? undefined : { background: project.accentColor }}
        />}
      </ProjectTransition>

      {/* At a glance */}
      <Column maxWidth="s" fillWidth gap="24">
        <Grid columns="2" s={{ columns: 1 }} gap="24" fillWidth>
          <Column gap="8">
            <Text variant="label-strong-s" onBackground="neutral-strong">
              Role
            </Text>
            <Text variant="body-default-m" onBackground="neutral-weak">
              {project.role}
            </Text>
          </Column>
          {project.url && (
            <Column gap="8" className={project.liveUrl ? styles.linkGroup : undefined}>
              <Text variant="label-strong-s" onBackground="neutral-strong">
                {project.liveUrl ? "Links" : project.personal ? "Source" : "Live"}
              </Text>
              <ProjectLinks project={project} />
            </Column>
          )}
        </Grid>
        <Column gap="12">
          <Text variant="label-strong-s" onBackground="neutral-strong">
            Technologies
          </Text>
          <ToolTags tools={project.technologies} size="m" />
        </Column>
        {project.designTools.length > 0 && (
          <Column gap="12">
            <Text variant="label-strong-s" onBackground="neutral-strong">
              Design tools
            </Text>
            <ToolTags tools={project.designTools} size="m" />
          </Column>
        )}
      </Column>

      <hr className="section-divider" />

      {/* Company overview */}
      <Section title={project.personal ? "Why I started" : "About the company"}>
        <Column gap="16">
          <Row gap="8" wrap>
            <Tag size="m" variant="neutral">
              {project.company.industry}
            </Tag>
          </Row>
          <Text variant="body-default-m" onBackground="neutral-weak">
            {project.company.about}
          </Text>
          {project.company.notable && (
            <Text variant="body-default-m" onBackground="neutral-weak">
              {project.company.notable}
            </Text>
          )}
        </Column>
      </Section>

      {/* Overview & objectives */}
      <Section title={project.personal ? "How it works" : "What we wanted to make easier"}>
        <Text variant="body-default-m" onBackground="neutral-weak">
          {project.overview}
        </Text>
        <BulletList items={project.objectives} />
      </Section>

      {/* Contributions */}
      <Section title={project.personal ? "What I built" : "Examples of my work"}>
        <BulletList items={project.contributions} />
      </Section>

      {/* Process */}
      {project.process && project.process.length > 0 && (
        <Section title={project.personal ? "How I built it" : "How we worked"}>
          <Column gap="24">
            {project.process.map((step, i) => (
              <Row key={i} gap="16" vertical="start">
                <Flex
                  minWidth="32"
                  height="32"
                  radius="full"
                  horizontal="center"
                  vertical="center"
                  background="brand-alpha-weak"
                >
                  <Text variant="label-strong-s" onBackground="brand-strong">
                    {i + 1}
                  </Text>
                </Flex>
                <Column gap="4">
                  <Heading as="h3" variant="heading-strong-s">
                    {step.title}
                  </Heading>
                  <Text variant="body-default-m" onBackground="neutral-weak">
                    {step.description}
                  </Text>
                </Column>
              </Row>
            ))}
          </Column>
        </Section>
      )}

      {/* Challenges */}
      {project.challenges && project.challenges.length > 0 && (
        <Section title="Questions we worked through">
          <Column gap="24">
            {project.challenges.map((item, i) => (
              <Column
                key={i}
                gap="12"
                padding="24"
                radius="l"
                border="neutral-alpha-weak"
                background="surface"
              >
                <Column gap="4">
                  <Text variant="label-strong-s" onBackground="neutral-strong">
                    Challenge
                  </Text>
                  <Text variant="body-default-m" onBackground="neutral-weak">
                    {item.challenge}
                  </Text>
                </Column>
                <Column gap="4">
                  <Text variant="label-strong-s" onBackground="brand-strong">
                    Solution
                  </Text>
                  <Text variant="body-default-m" onBackground="neutral-weak">
                    {item.solution}
                  </Text>
                </Column>
              </Column>
            ))}
          </Column>
        </Section>
      )}

      {/* Outcomes */}
      {project.outcomes && project.outcomes.length > 0 && (
        <Section title={project.personal ? "Why I keep tinkering" : "What changed"}>
          <BulletList items={project.outcomes} />
        </Section>
      )}

      {/* Before & After */}
      {project.beforeAfter && project.beforeAfter.length > 0 && (
        <Column fillWidth horizontal="center" gap="40">
          <Heading as="h2" variant="heading-strong-l" align="center">
            Before &amp; After
          </Heading>
          {project.comparisonNote && (
            <Text variant="body-default-m" align="center" onBackground="neutral-weak">
              {project.comparisonNote}
            </Text>
          )}
          <Column fillWidth gap="64">
            {project.beforeAfter.map((ba, i) => (
              <Column key={i} gap="12">
                <Text variant="label-strong-s" align="center">
                  {ba.description}
                </Text>
                <BeforeAndAfter
                  frame
                  frameTitle={`${project.title} — ${ba.description}`}
                  sidebarDetail={ba.sidebarDetail}
                  hover
                  before={{ src: ba.before, alt: `${ba.description} before`, label: "Before" }}
                  after={{ src: ba.after, alt: `${ba.description} after`, label: "After" }}
                />
              </Column>
            ))}
          </Column>
        </Column>
      )}

      {/* Gallery */}
      {(project.gallery?.length || project.galleryPairs?.length) ? (
        <Column id="gallery" fillWidth horizontal="center" gap="40" style={{ scrollMarginTop: "6rem" }}>
          <Heading as="h2" variant="heading-strong-l" align="center">
            Gallery
          </Heading>
          {project.galleryIntro && (
            <Column maxWidth="s">
              <Text variant="body-default-l" onBackground="neutral-weak" align="center" wrap="balance">
                {project.galleryIntro}
              </Text>
            </Column>
          )}
          {project.galleryPairs?.map(({ title, caption, desktop, mobile }) => (
            <figure className={styles.screenPair} key={desktop.src}>
              <Heading as="h3" variant="heading-strong-m">{title}</Heading>
              <div className={styles.desktopShot}>
                <EnlargeableMedia
                  radius="m"
                  sizes="(max-width: 640px) 100vw, (max-width: 1200px) 75vw, 750px"
                  aspectRatio={desktop.width + " / " + desktop.height}
                  objectFit="contain"
                  alt={desktop.alt}
                  src={desktop.src}
                />
              </div>
              <div className={styles.mobileShot}>
                <EnlargeableMedia
                  radius="m"
                  sizes="(max-width: 640px) 60vw, 410px"
                  aspectRatio="390 / 844"
                  objectFit="contain"
                  alt={mobile.alt}
                  src={mobile.src}
                />
              </div>
              <figcaption>
                <Text variant="body-default-s" onBackground="neutral-weak">{caption}</Text>
              </figcaption>
            </figure>
          ))}
          {project.gallery && (
          <Grid columns="2" s={{ columns: 1 }} gap="16" fillWidth
            style={project.personal ? { maxWidth: "44rem", rowGap: "2.5rem" } : undefined}>
            {project.gallery.map((image) => {
              const media = (
                <EnlargeableMedia
                  key={image.src}
                  radius="m"
                  objectFit="contain"
                  sizes="(max-width: 1024px) 100vw, 512px"
                  aspectRatio={image.aspectRatio ?? "16 / 9"}
                  alt={image.alt}
                  src={image.src}
                />
              );
              if (image.sourceUrl) return (
                <Column key={image.src} fillWidth gap="8">
                  {media}
                  <Text variant="body-default-s" onBackground="neutral-weak">
                    {image.caption} · <SmartLink href={image.sourceUrl}>{image.sourceLabel ?? "Phocas documentation"}</SmartLink>
                  </Text>
                </Column>
              );
              if (!image.caption) return media;
              return (
                <Column key={image.src} gap="16" fillWidth style={{ maxWidth: "21rem", justifySelf: "center" }}>
                  {media}
                  <Text variant="body-default-s" onBackground="neutral-weak">{image.caption}</Text>
                </Column>
              );
            })}
          </Grid>
          )}
        </Column>
      ) : null}

      {/* Footer nav */}
      <Column maxWidth="s" fillWidth horizontal="center" gap="24" paddingTop="24">
        <hr className="section-divider" />
        {project.personal && (
          <div className={styles.linkGroup} style={{ width: "100%", display: "grid", justifyItems: "center" }}>
            <ProjectLinks project={project} />
          </div>
        )}
        <BackToProjects />
      </Column>

      <ScrollToHash />
    </Column>
  );
}
