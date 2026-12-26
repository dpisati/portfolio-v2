import { person, social } from "@/resources";
import { IconButton, Row, Text } from "@once-ui-system/core";
import styles from "./Footer.module.scss";

export const Footer = () => {
  const linkedIn = social.find((item) => item.icon === "linkedin")?.link;
  const currentYear = Math.max(2027, new Date().getFullYear());

  return (
    <Row
      as="footer"
      fillWidth
      padding="4"
      paddingBottom="40"
      horizontal="center"
      s={{ direction: "column" }}
    >
      <Row
        className={styles.mobile}
        maxWidth="m"
        paddingY="8"
        paddingX="16"
        gap="16"
        horizontal="between"
        vertical="center"
        s={{
          direction: "column",
          horizontal: "center",
        }}
      >
        <Text variant="body-default-s" onBackground="neutral-strong">
          <a href="/credits.html" title="Credits" className={styles.credit}>© {currentYear}</a>
          {" / "}
          <a href={linkedIn} target="_blank" rel="noopener noreferrer" className={styles.name}>
            {person.name}
          </a>
        </Text>
        <Row gap="16">
          {social.map(
            (item) =>
              item.link && (
                <IconButton
                  key={item.name}
                  href={item.link}
                  icon={item.icon}
                  tooltip={item.name}
                  size="s"
                  variant="ghost"
                  target="_blank"
                />
              ),
          )}
        </Row>
      </Row>
      <Row height="80" hide s={{ hide: false }} />
    </Row>
  );
};
