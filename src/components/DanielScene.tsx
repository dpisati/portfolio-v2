import { FiMail, FiMessageCircle, FiMousePointer, FiPenTool } from "react-icons/fi";
import styles from "./DanielScene.module.scss";

export function DanielScene({ scene }: { scene: "hero" | "design" | "contact" }) {
  return (
    <div className={styles.scene} data-scene={scene} aria-hidden="true">
      <img
        className={styles.character}
        src={"/images/daniel-" + scene + ".webp"}
        alt=""
        loading={scene === "hero" ? "eager" : "lazy"}
      />
      {scene === "hero" ? (
        ["figma-original", "vscode-original", "claude", "codex"].map((tool) => (
          <span key={tool} className={styles.token}>
            <img src={"/images/tools/" + tool + ".svg"} alt="" />
          </span>
        ))
      ) : (
        <>
          <span className={styles.token}>
            {scene === "design" ? <FiPenTool /> : <FiMessageCircle />}
          </span>
          <span className={styles.token}>
            {scene === "design" ? <FiMousePointer /> : <FiMail />}
          </span>
        </>
      )}
    </div>
  );
}
