import type { AnimalType } from "./types";

import storytellerFoxUrl from "@/assets/images/animals/fox/stage5/Literature/Collection.png";
import librarianFoxUrl from "@/assets/images/animals/fox/stage5/HumanitiesSocial/Collection.png";
import researcherFoxUrl from "@/assets/images/animals/fox/stage5/ScienceTechnology/Collection.png";
import artistFoxUrl from "@/assets/images/animals/fox/stage5/ArtEssay/Collection.png";
import architectFoxUrl from "@/assets/images/animals/fox/stage5/PracticalSelfHelp/Collection.png";
import travelerFoxUrl from "@/assets/images/animals/fox/stage5/Unknown/Collection.png";
import { GENRE, type Genre } from "@/entities/book/model";
import { getT } from "@/shared/i18n";

type AnimalJobAppearance = {
  /** 직업 여우 이름 (현재 언어로 읽힌다) */
  readonly name: string;
  /** "여우"/"Fox"를 뺀 짧은 이름 (좁은 칸용) */
  readonly shortName: string;
  genre: Genre;
  imgUrl: string;
};

// TODO: ending.mapper.ts와 중복됨. 추후 통합하기
export const ANIMAL_JOB_APPEARANCE: Record<
  AnimalType,
  Record<Genre, AnimalJobAppearance>
> = {
  fox: {
    Literature: {
      get name() {
        return getT().job.Literature;
      },
      get shortName() {
        return getT().jobShort.Literature;
      },
      genre: GENRE.Literature,
      imgUrl: storytellerFoxUrl,
    },
    HumanitiesSocial: {
      get name() {
        return getT().job.HumanitiesSocial;
      },
      get shortName() {
        return getT().jobShort.HumanitiesSocial;
      },
      genre: GENRE.HumanitiesSocial,
      imgUrl: librarianFoxUrl,
    },
    ScienceTechnology: {
      get name() {
        return getT().job.ScienceTechnology;
      },
      get shortName() {
        return getT().jobShort.ScienceTechnology;
      },
      genre: GENRE.ScienceTechnology,
      imgUrl: researcherFoxUrl,
    },
    ArtEssay: {
      get name() {
        return getT().job.ArtEssay;
      },
      get shortName() {
        return getT().jobShort.ArtEssay;
      },
      genre: GENRE.ArtEssay,
      imgUrl: artistFoxUrl,
    },
    PracticalSelfHelp: {
      get name() {
        return getT().job.PracticalSelfHelp;
      },
      get shortName() {
        return getT().jobShort.PracticalSelfHelp;
      },
      genre: GENRE.PracticalSelfHelp,
      imgUrl: architectFoxUrl,
    },
    Unknown: {
      get name() {
        return getT().job.Unknown;
      },
      get shortName() {
        return getT().jobShort.Unknown;
      },
      genre: GENRE.Unknown,
      imgUrl: travelerFoxUrl,
    },
  },

  // TODO: 나중에 이렇게 추가
  // cat: { ... },
  // bear: { ... },
};
