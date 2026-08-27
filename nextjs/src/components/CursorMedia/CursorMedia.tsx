'use client';

import { RefObject, useEffect, useRef } from 'react';
import { Project } from '@/types/project';
import styles from './CursorMedia.module.css';

interface CursorMediaProps {
  project: Project | null;
  containerRef: RefObject<HTMLDivElement | null>;
}

export default function CursorMedia({ project, containerRef }: CursorMediaProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const lastProject = useRef<Project | null>(null);

  if (project) lastProject.current = project;
  const displayProject = project ?? lastProject.current;

  useEffect(() => {
    if (!videoRef.current) return;
    if (project?.media.type === 'video') {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
    } else {
      videoRef.current.pause();
    }
  }, [project?.id]);

  const isActive = project !== null;

  return (
    <div ref={containerRef} className={styles.outer}>
      <div className={`${styles.inner}${isActive ? ` ${styles.active}` : ''}`}>
        {displayProject?.media.type === 'image' ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={displayProject.media.src}
            alt={displayProject.media.alt ?? ''}
            className={styles.media}
          />
        ) : displayProject?.media.type === 'video' ? (
          <video
            ref={videoRef}
            src={displayProject.media.src}
            muted
            loop
            playsInline
            className={styles.media}
          />
        ) : null}
      </div>
    </div>
  );
}
