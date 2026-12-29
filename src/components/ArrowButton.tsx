import { Button } from "@once-ui-system/core";
import styles from "./DanielScene.module.scss";

type ArrowButtonProps = { id?: string; href: string; children: string };

export function ArrowButton({ id, href, children }: ArrowButtonProps) {
  return (
    <Button
      data-spotlight=""
      id={id}
      {...{ prefetch: false }}
      data-border="rounded"
      href={href}
      variant="secondary"
      size="m"
      className={styles.aboutLink}
      suffixIcon="arrowRight"
    >
      {children}
    </Button>
  );
}
