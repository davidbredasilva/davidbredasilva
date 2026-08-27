export type MediaType = 'image' | 'video';

export interface Project {
  id: string;
  title: string;
  href: string;
  media: {
    type: MediaType;
    src: string;
    alt?: string;
  };
}
