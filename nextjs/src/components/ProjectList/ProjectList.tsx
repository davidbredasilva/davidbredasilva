'use client';

import { useEffect, useRef, useState } from 'react';
import { Project } from '@/types/project';
import ProjectItem from '@/components/ProjectItem/ProjectItem';
import CursorMedia from '@/components/CursorMedia/CursorMedia';
import styles from './ProjectList.module.css';

interface ProjectListProps {
  projects: Project[];
}

export default function ProjectList({ projects }: ProjectListProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const mousePos = useRef({ x: 0, y: 0 });
  const currentPos = useRef({ x: 0, y: 0 });
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      mousePos.current.x = e.clientX;
      mousePos.current.y = e.clientY;
    };

    let rafId: number;
    const animate = () => {
      currentPos.current.x += (mousePos.current.x - currentPos.current.x) * 0.15;
      currentPos.current.y += (mousePos.current.y - currentPos.current.y) * 0.15;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${currentPos.current.x}px, ${currentPos.current.y}px)`;
      }

      rafId = requestAnimationFrame(animate);
    };

    document.addEventListener('mousemove', onMouseMove);
    rafId = requestAnimationFrame(animate);

    const isTouchDevice = 'ontouchstart' in window;
    if (isTouchDevice) {
      const onTouchStart = (e: TouchEvent) => {
        const touch = e.touches[0];
        mousePos.current.x = touch.clientX;
        mousePos.current.y = touch.clientY;
        currentPos.current.x = touch.clientX;
        currentPos.current.y = touch.clientY;
      };
      document.addEventListener('touchstart', onTouchStart, { passive: true });
      return () => {
        document.removeEventListener('mousemove', onMouseMove);
        document.removeEventListener('touchstart', onTouchStart);
        cancelAnimationFrame(rafId);
      };
    }

    return () => {
      document.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className={styles.gallery}>
      <ul className={styles.list}>
        {projects.map((project, i) => (
          <ProjectItem
            key={project.id}
            project={project}
            isHovering={activeIndex !== null}
            isActive={activeIndex === i}
            onMouseEnter={() => setActiveIndex(i)}
            onMouseLeave={() => setActiveIndex(null)}
          />
        ))}
      </ul>
      <CursorMedia
        project={activeIndex !== null ? projects[activeIndex] : null}
        containerRef={cursorRef}
      />
    </div>
  );
}
