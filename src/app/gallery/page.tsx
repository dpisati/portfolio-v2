import { PortfolioSeo, pageMetadata } from "@/components/PortfolioSeo";
import GalleryView from "@/components/gallery/GalleryView";
import { gallery } from "@/resources";
import { Flex, Heading } from "@once-ui-system/core";

const seo = { path: gallery.path, title: "Illustrations and Visual Design | Daniel Pisati", description: gallery.description };
export const metadata = pageMetadata(seo);

export default function Gallery() {
  return (
    <Flex maxWidth="l" align="center" className="bg-red-500!">
      <PortfolioSeo {...seo} />
      <div className="w-full flex flex-col justify-center items-center text-center">
        <Heading marginBottom="l" variant="display-default-m" align="center">
          {gallery.title}
        </Heading>
        <p
          style={{
            maxWidth: "800px",
            color: "var(--neutral-on-background-weak)",
            margin: "0 auto",
            marginBottom: "48px",
            marginTop: "24px",
            lineHeight: 1.8,
            paddingInline: "var(--gallery-inset, 16px)",
          }}
        >
          {gallery.description}
        </p>

        <hr className="section-divider" style={{ marginBlock: "48px" }} />

        <GalleryView />
      </div>
    </Flex>
  );
}
