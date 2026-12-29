import { SiAdobephotoshop, SiDocker, SiFigma, SiJavascript, SiTypescript, SiNodedotjs, SiPostgresql, SiNextdotjs, SiPython, SiFirebase, SiStorybook, SiHtml5, SiCss3, SiMui, SiReact, SiRedux, SiJest, SiGo } from "react-icons/si";
import type { IconType } from "react-icons";
import styles from "./ToolTags.module.scss";
import Image from "next/image";
import { toolLookup } from "@/resources/tools";
import { Row } from "@once-ui-system/core";

// Use single-colour artwork where a silhouette would lose the lettering.
const neutralIcons: Partial<Record<string, IconType>> = {
  go: SiGo,
  node: SiNodedotjs,
  postgres: SiPostgresql,
  nextjs: SiNextdotjs,
  python: SiPython,
  firebase: SiFirebase,
  storybook: SiStorybook,
  html: SiHtml5,
  css: SiCss3,
  "material-ui": SiMui,
  react: SiReact,
  redux: SiRedux,
  jest: SiJest,
  docker: SiDocker,
  figma: SiFigma,
  photoshop: SiAdobephotoshop,
  javascript: SiJavascript,
  typescript: SiTypescript,
};

interface ToolTagsProps {
  /** Tool ids that map to entries in tools.ts */
  tools: string[];
  size?: "s" | "m" | "l";
}

export function ToolTags({ tools, size = "m" }: ToolTagsProps) {
  return (
    <Row wrap gap="8">
      {tools.map((toolId) => {
        const meta = toolLookup[toolId];
        if (!meta) return null;
        const Mark = neutralIcons[toolId] ?? meta.icon;
        return (
          <span key={toolId} className={styles.neutral} data-tool={toolId} data-size={size}>
            {typeof Mark === "string" ? (
              <Image src={Mark} alt="" width={18} height={18} />
            ) : (
              <Mark size={18} aria-hidden />
            )}
            {meta.title}
          </span>
        );
      })}
    </Row>
  );
}
