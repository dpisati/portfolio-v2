import { SiAdobephotoshop, SiDocker, SiFigma, SiJavascript, SiTypescript } from "react-icons/si";
import type { IconType } from "react-icons";
import styles from "./ToolTags.module.scss";
import Image from "next/image";
import { toolLookup } from "@/resources/tools";
import { Row, Tag } from "@once-ui-system/core";

// Use single-colour artwork where a silhouette would lose the lettering.
const neutralIcons: Partial<Record<string, IconType>> = {
  docker: SiDocker,
  figma: SiFigma,
  photoshop: SiAdobephotoshop,
  javascript: SiJavascript,
  typescript: SiTypescript,
};

interface ToolTagsProps {
  neutral?: boolean;
  /** Tool ids that map to entries in tools.ts */
  tools: string[];
  size?: "s" | "m" | "l";
}

export function ToolTags({ tools, size = "m", neutral = false }: ToolTagsProps) {
  return (
    <Row wrap gap="8">
      {tools.map((toolId) => {
        const meta = toolLookup[toolId];
        if (!meta) return null;
        if (neutral) {
          const Mark = neutralIcons[toolId] ?? meta.icon;
          return (
            <span key={toolId} className={styles.neutral} data-tool={toolId}>
              {typeof Mark === "string" ? (
                <Image src={Mark} alt="" width={18} height={18} />
              ) : (
                <Mark size={18} aria-hidden />
              )}
              {meta.title}
            </span>
          );
        }
        return (
          <Tag
            key={toolId}
            size={size}
            style={{
              background: meta.backgroundColor,
              color: meta.textColor,
              display: "flex",
              alignItems: "center",
              gap: "0.4rem",
              padding: "4px 8px",
            }}
          >
            {typeof meta.icon !== "string" ? (
              <meta.icon aria-hidden size={20} style={{ verticalAlign: "middle", marginRight: 6 }} />
            ) : (
              <Image
                loading="lazy"
                src={meta.icon}
                alt=""
                width={18}
                height={18}
                style={{
                  objectFit: "contain",
                  filter:
                    toolId === "nextjs"
                      ? "invert(1)"
                      : ["claude", "codex", "express", "github"].includes(toolId)
                        ? "brightness(0) invert(1)"
                        : undefined,
                  verticalAlign: "middle",
                  marginRight: 6,
                }}
              />
            )}
            {meta.title}
          </Tag>
        );
      })}
    </Row>
  );
}
