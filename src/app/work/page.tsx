import { PortfolioSeo, pageMetadata } from "@/components/PortfolioSeo";
import { getProjects } from "@/resources/projects";
import { BeforeAndAfter } from "@/components";
import { work } from "@/resources";
import { Column, Heading, Text } from "@once-ui-system/core";

const seo = { path: work.path, title: "Interface Redesigns Before and After | Daniel Pisati", description: "Compare interface designs before and after changes to navigation, project planning and other everyday workflows." };
export const metadata = pageMetadata(seo);

const beforeAndAfters = getProjects().flatMap((project) =>
  (project.beforeAfter ?? []).map(({ before, after, description, sidebarDetail }) => ({
    frameTitle: project.title + " — " + description,
    frame: true,
    sidebarDetail,
    before: { src: before, alt: description + " before", label: "Before" },
    after: { src: after, alt: description + " after", label: "After" },
  })),
);

export default function Work() {
  return (
    <Column maxWidth="m" paddingTop="24">
      <PortfolioSeo {...seo} />
      <Heading marginBottom="l" variant="display-default-m" align="center">
        {work.title}
      </Heading>
      <Text as="div" variant="body-default-l" align="center">
        Sometimes a small change makes a familiar task easier. Start with the two menus below, then slide across the other screens to see what changed.
      </Text>
      {/* <Heading
        as="h2"
        variant="heading-strong-l"
        marginTop="64"
        marginBottom="40"
        align="center"
      >
        Experience
      </Heading> */}
      {/* <Row gap="32" wrap>
        {workExperience.map((exp) => (
          <WorkExperienceCard key={exp.slug} experience={exp} />
        ))}
      </Row> */}
      <Heading as="h2" variant="heading-strong-l" marginTop="l" marginBottom="40" align="center">
        Before & After
      </Heading>
      <Column gap="160">
        {beforeAndAfters.map((props, index) => (
          <BeforeAndAfter key={index} {...props} />
        ))}
      </Column>

      {/* <Projects /> */}
    </Column>
  );
}
