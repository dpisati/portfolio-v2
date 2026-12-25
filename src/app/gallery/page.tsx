import GalleryView from "@/components/gallery/GalleryView";
import { baseURL, gallery, person } from "@/resources";
import { EnlargeableMedia } from "@/components/media/EnlargeableMedia";
import { getProject } from "@/resources/projects";
import { Column, Flex, Grid, Heading, Meta, Schema, SmartLink, Text } from "@once-ui-system/core";

export async function generateMetadata() {
  return Meta.generate({
    title: gallery.title,
    description: gallery.description,
    baseURL: baseURL,
    image: `/api/og/generate?title=${encodeURIComponent(gallery.title)}`,
    path: gallery.path,
  });
}

export default function Gallery() {
  const pawwatch = getProject("pawwatch");
  const screens = pawwatch?.gallery?.filter((image) => image.featuredInGallery);
  return (
    <Flex maxWidth="l" align="center" className="bg-red-500!">
      <Schema
        as="webPage"
        baseURL={baseURL}
        title={gallery.title}
        description={gallery.description}
        path={gallery.path}
        image={`/api/og/generate?title=${encodeURIComponent(gallery.title)}`}
        author={{
          name: person.name,
          url: `${baseURL}${gallery.path}`,
          image: `${baseURL}${person.avatar}`,
        }}
      />
      <div className="w-full flex flex-col justify-center items-center text-center">
        <Heading marginBottom="l" variant="display-default-m" align="center">
          {gallery.title}
        </Heading>
        <p
          style={{
            maxWidth: "800px",
            margin: "0 auto",
            marginBottom: "48px",
            marginTop: "24px",
            lineHeight: 1.8,
            padding: "0 16px",
          }}
        >
          {gallery.description}
        </p>

        <hr
          style={{
            width: "100%",
            borderColor: "rgba(0, 0, 0, 0.1)",
            margin: "48px 0",
          }}
        />

        <GalleryView />
        {pawwatch && screens?.length ? (
          <Column as="section" id="pawwatch" style={{ scrollMarginTop: "6rem" }} fillWidth horizontal="center" gap="24" paddingTop="48">
            <Heading as="h2" variant="heading-strong-xl">{pawwatch.title}</Heading>
            <Column maxWidth="s">
              <Text variant="body-default-l" align="center" wrap="balance">
                I turned a spare phone into a pet camera for my two Scotties. These demo screens
                show the phone at home, the view from my pocket and the bark history I can check later.
              </Text>
            </Column>
            <Grid columns="3" s={{ columns: 1 }} gap="24" fillWidth>
              {screens.map((image) => (
                <Column key={image.src} fillWidth style={{ maxWidth: "20rem", justifySelf: "center" }}>
                  <EnlargeableMedia
                    src={image.src}
                    alt={image.alt}
                    aspectRatio={image.aspectRatio}
                    radius="m"
                    objectFit="contain"
                    sizes="(max-width: 720px) 90vw, 320px"
                  />
                </Column>
              ))}
            </Grid>
            <SmartLink href={`/projects/${pawwatch.slug}`} suffixIcon="arrowRight">
              See how I built PawWatch
            </SmartLink>
          </Column>
        ) : null}
      </div>
    </Flex>
  );
}
