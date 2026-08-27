import { Project } from '@/types/project';
import styles from './ProjectItem.module.css';

interface ProjectItemProps {
  project: Project;
  isHovering: boolean;
  isActive: boolean;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}

export default function ProjectItem({
  project,
  isHovering,
  isActive,
  onMouseEnter,
  onMouseLeave,
}: ProjectItemProps) {
  const linkClass = [
    styles.link,
    isHovering && !isActive ? styles.dimmed : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <li className={styles.item}>
      <a
        href={project.href}
        className={linkClass}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
      >
        <span className={styles.title}>{project.title}</span>
      </a>
    </li>
  );
}
