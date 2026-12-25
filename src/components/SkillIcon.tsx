import Image from "next/image";
import type { IconType } from "react-icons";
import { FiLink } from "react-icons/fi";
import {
  SiAmazonwebservices,
  SiCssmodules,
  SiExpress,
  SiGithub,
  SiNextdotjs,
} from "react-icons/si";

const symbols: Record<string, IconType> = {
  AWS: SiAmazonwebservices,
  "CSS Modules": SiCssmodules,
  Express: SiExpress,
  GitHub: SiGithub,
  "Next.js": SiNextdotjs,
  "REST APIs": FiLink,
};

export default function SkillIcon({ title, src }: { title: string; src?: string }) {
  const Symbol = symbols[title];
  if (Symbol) return <Symbol aria-hidden size={36} />;
  return src ? (
    <Image width={36} height={36} alt="" src={src} style={{ objectFit: "contain" }} />
  ) : null;
}
