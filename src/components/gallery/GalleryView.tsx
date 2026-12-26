"use client";

import { EnlargeableMedia } from "@/components/media/EnlargeableMedia";
import { gallery } from "@/resources";
import { syncaida } from "@/resources/syncaida";
import { Grid, Column, Heading, Text, MasonryGrid } from "@once-ui-system/core";

export default function GalleryView() {
  return (
    <div className="w-full flex flex-col justify-center items-center text-center">
      <Column as="section" fillWidth horizontal="center" gap="24" marginBottom="64">
        <Heading as="h2" variant="heading-strong-xl">
          {syncaida.title}
        </Heading>
        <Column maxWidth="s">
          <Text variant="body-default-l" onBackground="neutral-weak" align="center" wrap="balance">
            {syncaida.galleryIntro}
          </Text>
        </Column>
        <Grid columns="2" s={{ columns: 1 }} gap="16" fillWidth>
          {syncaida.gallery.map((image) => (
            <EnlargeableMedia
              key={image.src}
              src={image.src}
              alt={image.alt}
              aspectRatio={image.aspectRatio ?? "16 / 9"}
              radius="m"
              objectFit="contain"
              sizes="(max-width: 720px) 100vw, 50vw"
            />
          ))}
        </Grid>
      </Column>
      {gallery.projects.map((project) => (
        <Column
          as="section"
          key={project.title}
          id={project.title.toLowerCase().replaceAll(" ", "-")}
          fillWidth
          horizontal="center"
          gap="24"
          marginBottom="64"
          style={{ scrollMarginTop: "6rem" }}
        >
          <Heading as="h2" variant="heading-strong-xl">{project.title}</Heading>
          <Column maxWidth="s">
            <Text variant="body-default-l" onBackground="neutral-weak" align="center" wrap="balance">
              {project.desc}
            </Text>
          </Column>
          <MasonryGrid columns={2} s={{ columns: 1 }} gap="40">
            {project.images.map((image, index) => (
              <EnlargeableMedia
                priority={false}
                sizes="(max-width: 560px) 100vw, 50vw"
                key={index}
                radius="m"
                objectFit="contain"
                src={image.src}
                alt={image.alt}
              />
            ))}
          </MasonryGrid>
        </Column>
      ))}
    </div>
  );
}
