import { GENRE, type Genre } from "@/entities/book/model/types";
import { getT } from "@/shared/i18n";

import ending1 from "@/assets/images/animals/fox/endings/ending1.webp";
import ending2 from "@/assets/images/animals/fox/endings/ending2.webp";
import ending3 from "@/assets/images/animals/fox/endings/ending3.webp";
import ending4 from "@/assets/images/animals/fox/endings/ending4.webp";
import ending5 from "@/assets/images/animals/fox/endings/ending5.webp";
import ending6 from "@/assets/images/animals/fox/endings/ending6.webp";

export function getEndingImageByGenre(genre?: Genre | null) {
  switch (genre) {
  case GENRE.Literature:
    return ending1;
  case GENRE.HumanitiesSocial:
    return ending2;
  case GENRE.ScienceTechnology:
    return ending3;
  case GENRE.ArtEssay:
    return ending4;
  case GENRE.PracticalSelfHelp:
    return ending5;
  case GENRE.Unknown:
  default:
    return ending6;
  }
}

export function getEndingTitleByGenre(genre?: Genre | null) {
  return getT().ending.title[genre ?? GENRE.Unknown];
}
