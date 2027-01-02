import { FiExternalLink } from "react-icons/fi";
import styles from "../DanielScene.module.scss";

export function OpenProjectLink({ href, title }: { href: string; title: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" data-spotlight="solid" className={`${styles.workLink} ${styles.liveProject}`}>
      Open {title} <FiExternalLink size={16} aria-hidden="true" />
    </a>
  );
}
