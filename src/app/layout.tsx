import "@/resources/custom.css";
import "@once-ui-system/core/css/styles.css";
import "@once-ui-system/core/css/tokens.css";

import { PageTransition } from "@/components/PageTransition";
import { ButtonGlow } from "@/components/ButtonGlow";
import classNames from "classnames";

import { Footer, Header, Providers, RouteGuard, ScrollToTop } from "@/components";
import type { Metadata } from "next";
import { baseURL, dataStyle, effects, fonts, home, person, style } from "@/resources";
import {
  Background,
  Column,
  Flex,
  type opacity as OpacityType,
  RevealFx,
  type SpacingToken,
} from "@once-ui-system/core";

export const metadata: Metadata = {
  metadataBase: new URL(baseURL),
  title: home.title,
  description: home.description,
  authors: [{ name: person.name, url: new URL("/about", baseURL) }],
  creator: person.name,
  robots: { googleBot: { "max-image-preview": "large" } },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <Flex
      suppressHydrationWarning
      as="html"
      lang="en"
      data-theme={style.theme}
      fillWidth
      className={classNames(
        fonts.heading.variable,
        fonts.code.variable,
      )}
    >
      <head>
        <script
          id="theme-init"
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  const root = document.documentElement;
                  
                  // Set defaults from config
                  const config = ${JSON.stringify({
                    brand: style.brand,
                    accent: style.accent,
                    neutral: style.neutral,
                    solid: style.solid,
                    "solid-style": style.solidStyle,
                    border: style.border,
                    surface: style.surface,
                    transition: style.transition,
                    scaling: style.scaling,
                    "viz-style": dataStyle.variant,
                  })};
                  
                  // Apply default values
                  Object.entries(config).forEach(([key, value]) => {
                    root.setAttribute('data-' + key, value);
                  });
                  
                  // Start each document in dark mode. Once UI reads this before hydration.
                  // A forced ThemeProvider prop would disable the manual toggle.
                  localStorage.setItem('data-theme', root.dataset.theme);

                  // Apply any saved style overrides
                  const styleKeys = Object.keys(config);
                  styleKeys.forEach(key => {
                    const value = localStorage.getItem('data-' + key);
                    if (value) {
                      root.setAttribute('data-' + key, value);
                    }
                  });
                } catch (e) {
                  console.error('Failed to initialize theme:', e);
                  document.documentElement.setAttribute('data-theme', 'dark');
                }
              })();
            `,
          }}
        />
      </head>
      <Providers>
        <Column
          suppressHydrationWarning
          as="body"
          background="page"
          fillWidth
          style={{ minHeight: "100vh" }}
          margin="0"
          padding="0"
          horizontal="center"
        >
          <RevealFx fill position="absolute">
            <Background
              mask={{
                x: effects.mask.x,
                y: effects.mask.y,
                radius: effects.mask.radius,
                cursor: effects.mask.cursor,
              }}
              gradient={{
                display: effects.gradient.display,
                opacity: effects.gradient.opacity as OpacityType,
                x: effects.gradient.x,
                y: effects.gradient.y,
                width: effects.gradient.width,
                height: effects.gradient.height,
                tilt: effects.gradient.tilt,
                colorStart: effects.gradient.colorStart,
                colorEnd: effects.gradient.colorEnd,
              }}
              dots={{
                display: effects.dots.display,
                opacity: effects.dots.opacity as OpacityType,
                size: effects.dots.size as SpacingToken,
                color: effects.dots.color,
              }}
              grid={{
                display: effects.grid.display,
                opacity: effects.grid.opacity as OpacityType,
                color: effects.grid.color,
                width: effects.grid.width,
                height: effects.grid.height,
              }}
              lines={{
                display: effects.lines.display,
                opacity: effects.lines.opacity as OpacityType,
                size: effects.lines.size as SpacingToken,
                thickness: effects.lines.thickness,
                angle: effects.lines.angle,
                color: effects.lines.color,
              }}
            />
          </RevealFx>
          <div aria-hidden="true" className="portfolio-texture" />
          <ScrollToTop />
          <ButtonGlow />
          <Header />
          <Flex fillWidth minHeight="16" s={{ hide: true }} />
          <Flex
            zIndex={0}
            fillWidth
            padding="l"
            className="portfolio-content"
            s={{ paddingBottom: "128" }}
            horizontal="center"
            flex={1}
          >
            <PageTransition>
              <Flex horizontal="center" fillWidth minHeight="0">
                <RouteGuard>{children}</RouteGuard>
              </Flex>
            </PageTransition>
          </Flex>
          <Footer />
        </Column>
      </Providers>
    </Flex>
  );
}
