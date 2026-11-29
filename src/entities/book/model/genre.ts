import { getT } from "@/shared/i18n";
import type { Genre } from "./types";

/** 장르 이름 (현재 언어) */
export function genreLabel(genre: Genre): string {
  return getT().genre[genre];
}

export const GENRES = [
  'Literature',
  'HumanitiesSocial',
  'ScienceTechnology',
  'ArtEssay',
  'PracticalSelfHelp',
  'Unknown',
] as const;