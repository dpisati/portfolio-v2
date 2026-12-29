"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

import { Fade, Flex, Line, Row, ToggleButton } from "@once-ui-system/core";

import { about, blog, display, gallery, person, projects, routes } from "@/resources";
import styles from "./Header.module.scss";
import { useProjectBack } from "./PageTransition";
import { isProjectDetail } from "./ScrollToTop";
import { ThemeToggle } from "./ThemeToggle";

type TimeDisplayProps = {
  timeZone: string;
  locale?: string; // Optionally allow locale, defaulting to 'en-GB'
};

const TimeDisplay: React.FC<TimeDisplayProps> = ({ timeZone, locale = "en-GB" }) => {
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      };
      const timeString = new Intl.DateTimeFormat(locale, options).format(now);
      setCurrentTime(timeString);
    };

    updateTime();
    const intervalId = setInterval(updateTime, 1000);

    return () => clearInterval(intervalId);
  }, [timeZone, locale]);

  return <>{currentTime}</>;
};

export default TimeDisplay;

// Once UI forwards link props to Next. Load destination pages on demand instead of prefetching the whole menu.
const navLinkProps = { size: "l", prefetch: false } as const;

export const Header = () => {
  const pathname = usePathname() ?? "";
  const router = useRouter();
  const goBack = useProjectBack();
  const navigation = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const nav = navigation.current;
    if (!nav) return;
    const measure = () => {
      const current = Array.from(nav.querySelectorAll<HTMLElement>('a[aria-current="page"]')).find(
        (item) => item.offsetWidth > 0,
      );
      if (!current) {
        nav.removeAttribute("data-selected");
        return;
      }
      const bounds = nav.getBoundingClientRect();
      const link = current.getBoundingClientRect();
      nav.style.setProperty("--selection-left", link.left - bounds.left - nav.clientLeft + "px");
      nav.style.setProperty("--selection-width", link.width + "px");
      nav.dataset.selected = "true";
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(nav);
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <>
      {/* backdropFilter disabled: a fixed blur re-blurs the page every scroll
          frame and makes scrolling laggy (esp. Firefox). The gradient fade stays. */}
      <Fade
        s={{ hide: true }}
        fillWidth
        position="fixed"
        height="80"
        zIndex={9}
        style={{ backdropFilter: "none", opacity: 0.5 }}
      />
      <Fade
        hide
        s={{ hide: false }}
        fillWidth
        position="fixed"
        bottom="0"
        to="top"
        height="80"
        zIndex={9}
        style={{ backdropFilter: "none", opacity: 0.5 }}
      />
      <Row
        fitHeight
        className={styles.position}
        position="sticky"
        as="header"
        zIndex={9}
        fillWidth
        padding="8"
        horizontal="center"
        data-border="rounded"
        s={{
          position: "fixed",
        }}
      >
        <Row paddingLeft="12" fillWidth vertical="center" textVariant="body-default-s">
          {display.location && <Row s={{ hide: true }}>{person.location}</Row>}
        </Row>
        <Row padding="4" fillWidth horizontal="center" className={styles.navContainer}>
          {isProjectDetail(pathname) && (
            <button
              type="button"
              aria-label="Back to previous page or all projects"
              className={styles.projectBack}
              onClick={() => {
                if (history.state?.portfolioOrigin?.detail === pathname) goBack(() => router.back());
                else router.replace("/projects");
              }}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M20 12H4m7-7-7 7 7 7" />
              </svg>
            </button>
          )}
          <nav ref={navigation} aria-label="Main" className={styles.glass}>
            <Row gap="4" vertical="center" textVariant="body-default-s" suppressHydrationWarning>
              {routes["/"] && (
                <ToggleButton
                  aria-label="Home"
                  prefixIcon="home"
                  {...navLinkProps}
                  href="/"
                  aria-current={pathname === "/" ? "page" : undefined}
                />
              )}
              <Line background="neutral-alpha-medium" vert maxHeight="24" />
              {routes["/about"] && (
                <>
                  <Row s={{ hide: true }}>
                    <ToggleButton
                      {...navLinkProps}
                      aria-label="About"
                      prefixIcon="person"
                      href="/about"
                      label={about.label}
                      aria-current={pathname === "/about" ? "page" : undefined}
                    />
                  </Row>
                  <Row hide s={{ hide: false }}>
                    <ToggleButton
                      aria-label="About"
                      prefixIcon="person"
                      href="/about"
                      aria-current={pathname === "/about" ? "page" : undefined}
                      {...navLinkProps}
                    />
                  </Row>
                </>
              )}
              {routes["/projects"] && (
                <>
                  <Row s={{ hide: true }}>
                    <ToggleButton
                      {...navLinkProps}
                      aria-label="Projects"
                      prefixIcon="grid"
                      href="/projects"
                      label={projects.label}
                      aria-current={pathname.startsWith("/projects") ? "page" : undefined}
                    />
                  </Row>
                  <Row hide s={{ hide: false }}>
                    <ToggleButton
                      aria-label="Projects"
                      prefixIcon="grid"
                      href="/projects"
                      {...navLinkProps}
                      aria-current={pathname.startsWith("/projects") ? "page" : undefined}
                    />
                  </Row>
                </>
              )}
              {routes["/blog"] && (
                <>
                  <Row s={{ hide: true }}>
                    <ToggleButton
                      aria-label="Blog"
                      prefixIcon="book"
                      {...navLinkProps}
                      href="/blog"
                      label={blog.label}
                      aria-current={pathname.startsWith("/blog") ? "page" : undefined}
                    />
                  </Row>
                  <Row hide s={{ hide: false }}>
                    <ToggleButton
                      aria-label="Blog"
                      prefixIcon="book"
                      {...navLinkProps}
                      href="/blog"
                      aria-current={pathname.startsWith("/blog") ? "page" : undefined}
                    />
                  </Row>
                </>
              )}
              {routes["/gallery"] && (
                <>
                  <Row s={{ hide: true }}>
                    <ToggleButton
                      aria-label="Gallery"
                      prefixIcon="gallery"
                      {...navLinkProps}
                      href="/gallery"
                      label={gallery.label}
                      aria-current={pathname.startsWith("/gallery") ? "page" : undefined}
                    />
                  </Row>
                  <Row hide s={{ hide: false }}>
                    <ToggleButton
                      aria-label="Gallery"
                      prefixIcon="gallery"
                      {...navLinkProps}
                      href="/gallery"
                      aria-current={pathname.startsWith("/gallery") ? "page" : undefined}
                    />
                  </Row>
                </>
              )}
              {display.themeSwitcher && (
                <>
                  <Line background="neutral-alpha-medium" vert maxHeight="24" />
                  <ThemeToggle />
                </>
              )}
            </Row>
          </nav>
        </Row>
        <Flex
          fillWidth
          horizontal="end"
          vertical="center"
          style={{
            pointerEvents: "none",
            zIndex: 1,
          }}
        />
      </Row>
    </>
  );
};
