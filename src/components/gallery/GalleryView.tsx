"use client";

import { EnlargeableMedia } from "@/components/media/EnlargeableMedia";
import { PreloadImage } from "@/components/media/PreloadImage";
import { gallery } from "@/resources";
import { syncaida } from "@/resources/syncaida";
import { Grid, Column, Heading, Text, MasonryGrid } from "@once-ui-system/core";
import { useState } from "react";
import { GalleryCarousel, type GalleryImage } from "./GalleryCarousel";

// The viewer runs through every section in page order.
const images: GalleryImage[] = [
  ...syncaida.gallery.map(({ src, alt }) => ({ src, alt, section: syncaida.title })),
  ...gallery.projects.flatMap(({ title, images }) =>
    images.map(({ src, alt }) => ({ src, alt, section: title })),
  ),
];
const leadSizes = "(max-width: 720px) 100vw, 50vw";
const offsets = gallery.projects.map((_, index) =>
  gallery.projects
    .slice(0, index)
    .reduce((sum, { images }) => sum + images.length, syncaida.gallery.length),
);

export default function GalleryView() {
  const [opened, setOpened] = useState<number | null>(null);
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
        <PreloadImage src={syncaida.gallery[0].src} sizes={leadSizes} />
        <Grid columns="2" s={{ columns: 1 }} gap="16" fillWidth>
          {syncaida.gallery.map((image, index) => (
            <EnlargeableMedia
              key={image.src}
              src={image.src}
              alt={image.alt}
              aspectRatio={image.aspectRatio ?? "16 / 9"}
              radius="m"
              objectFit="contain"
              priority={index === 0}
              sizes={leadSizes}
              onEnlarge={() => setOpened(index)}
            />
          ))}
        </Grid>
      </Column>
      {gallery.projects.map((project, section) => (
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
                onEnlarge={() => setOpened(offsets[section] + index)}
              />
            ))}
          </MasonryGrid>
        </Column>
      ))}
      {opened !== null && (
        <GalleryCarousel images={images} start={opened} onClose={() => setOpened(null)} />
      )}
    </div>
  );
}
