export type PageRoute =
  | 'home'
  | 'about'
  | 'portfolio'
  | 'project'
  | 'contact'
  | 'privacy'
  | 'terms';

export interface VideoClipSpec {
  posterTime: number;
  startTime: number;
  endTime: number;
}

export interface ProjectMediaItem {
  src: string;
  label: string;
  category: string;
  width: number;
  height: number;
  orientation: 'portrait' | 'landscape';
}

export interface ProjectVideoItem {
  src: string;
  label: string;
  poster?: string;
  orientation?: 'portrait' | 'landscape';
}

export interface ProjectDocumentItem {
  src: string;
  label: string;
}

export interface ProjectGalleryPlate {
  image: string;
  room: string;
  phase: 'EXECUTED PHOTO' | 'DESIGN RENDER';
  caption: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  category: 'RESIDENTIAL' | 'COMMERCIAL';
  location: string;
  area: string;
  timeline: string;
  year: string;
  scope: string;
  materialFocus: string;
  summary: string;
  architecturalNote: string;
  coverImage: string;
  secondaryImage: string;
  heroImage: string;
  gallery: ProjectGalleryPlate[];
  manifestKey:
    | 'divya-jyoti'
    | 'three-solutions'
    | 'deval-ben-office'
    | 'ekta-terrace'
    | 'hubtown-shikhar-lobby'
    | 'nikunj-bhai-ahmedabad';
}

export interface InteriorCraftPlate {
  id: string;
  name: string;
  discipline: string;
  material: string;
  detail: string;
  image: string;
}

export interface MaterialSwatch {
  id: string;
  name: string;
  origin: string;
  hex: string;
  secondaryHex: string;
  notes: string;
}
