import Image from "next/image";
import { toolLookup } from "@/resources/tools";
import { Row, Tag } from "@once-ui-system/core";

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
                      : toolId === "claude"
                        ? "brightness(0.25)"
                        : ["codex", "express", "github"].includes(toolId)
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
