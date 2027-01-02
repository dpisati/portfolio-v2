import Image from "next/image";
import contactAvatar from "../../public/images/daniel-contact.webp";
import { FiMail, FiMessageCircle, FiUsers } from "react-icons/fi";
import { PiChatsCircleBold, PiPencilSimpleBold, PiLightbulbBold } from "react-icons/pi";
import { HeroTransition } from "./PageTransition";
import styles from "./DanielScene.module.scss";

export function DanielScene({ scene }: { scene: "hero" | "design" | "contact" }) {
  const artwork = (
    <div className={styles.scene} data-scene={scene} data-reveal={scene === "hero" ? undefined : ""} aria-hidden={scene !== "hero"}>
      <Image
        className={styles.character}
        width={1254}
        height={1254}
        sizes={
          scene === "contact"
            ? "224px"
            : "(max-width: 768px) 272px, (max-width: 1024px) 42vw, 448px"
        }
        src={scene === "contact" ? contactAvatar : "/images/daniel-" + scene + ".webp"}
        alt=""
        preload={scene === "hero"}
        fetchPriority={scene === "hero" ? "high" : undefined}
      />
      {scene === "hero" ? (
        [
          ["figma-original", "Figma"],
          ["vscode-original", "VS Code"],
          ["claude", "Claude"],
          ["codex", "Codex"],
        ].map(([tool, label]) => (
          <span key={tool} className={styles.token} tabIndex={0} role="img" aria-label={label}>
            <span className={styles.tooltip} aria-hidden>
              {label}
            </span>
            <img src={"/images/tools/" + tool + ".svg"} width={32} height={32} alt="" />
          </span>
        ))
      ) : scene === "design" ? (
        <>
          <span className={styles.token}>
            <PiChatsCircleBold />
          </span>
          <span className={styles.token}>
            <PiPencilSimpleBold />
          </span>
          <span className={styles.token}>
            <FiUsers />
          </span>
          <span className={styles.token}>
            <PiLightbulbBold />
          </span>
        </>
      ) : (
        <>
          <span className={styles.token}>
            <FiMessageCircle />
          </span>
          <span className={styles.token}>
            <FiMail />
          </span>
        </>
      )}
    </div>
  );
  return scene === "hero" ? <HeroTransition>{artwork}</HeroTransition> : artwork;
}
