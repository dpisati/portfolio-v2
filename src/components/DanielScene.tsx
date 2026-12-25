import { FiMail, FiMessageCircle, FiHeart, FiUsers, FiMessageSquare } from "react-icons/fi";
import styles from "./DanielScene.module.scss";

export function DanielScene({ scene }: { scene: "hero" | "design" | "contact" }) {
  return (
    <div className={styles.scene} data-scene={scene} aria-hidden={scene !== "hero"}>
      <img
        className={styles.character}
        src={"/images/daniel-" + scene + ".webp"}
        alt=""
        loading={scene === "hero" ? "eager" : "lazy"}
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
            <img src={"/images/tools/" + tool + ".svg"} alt="" />
          </span>
        ))
      ) : scene === "design" ? (
        <>
          <span className={styles.token}>
            <FiMessageCircle />
          </span>
          <span className={styles.token}>
            <FiHeart />
          </span>
          <span className={styles.token}>
            <FiUsers />
          </span>
          <span className={styles.token}>
            <FiMessageSquare />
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
}
