export interface ImageMetadata {
  src: string;
  alt: string;
  legende: string;
  credit: string;
  sourceUrl?: string;
  licence: string | null;
  statutUtilisation: string;
}

export interface Source {
  titre: string;
  institution: string;
  url: string;
  note?: string;
  date?: string;
  inventaire?: string;
  reference?: string;
}

export interface Coiffe {
  id: string;
  slug: string;
  nom: string;
  familleId?: string;
  varianteLocale?: string;
  variantes: string[];
  type: string;
  periodes: string[];
  datation: string;
  datationDebut: number;
  datationFin: number;
  regions: string[];
  publics: string[];
  usages: string[];
  description: string;
  descriptionHistorique: string;
  materiaux: string[];
  fabrication: string;
  techniques: string[];
  outils: string[];
  pratiques: string[];
  incertitudes: string;
  image: ImageMetadata;
  sources: Source[];
  glossaireIds: string[];
  encyclopedieIds: string[];
}

export interface GlossaireEntry {
  id: string;
  terme: string;
  definition: string;
  coiffeIds: string[];
  articleIds: string[];
}

export interface ArticleEncyclopedie {
  id: string;
  slug: string;
  titre: string;
  resume: string;
  paragraphs: string[];
  coiffeIds: string[];
  glossaireIds: string[];
  sources: Source[];
}

export interface Periode {
  id: string;
  label: string;
  debut: number;
  fin: number;
}

export interface Region {
  id: string;
  label: string;
  description: string;
}
