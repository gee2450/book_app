import CharacterFrame from "@/screens/components/CharacterFrame";
import AnimalImage from "./EggImage";
import BookImage from "./BookImage";
import { ui } from "@/assets/images";

type Props = {
  page: 1 | 2 | 3
};

export default function ImagePanel({ page }: Props) {

  return (
    // 큰 화면에서는 260px, 높이가 부족하면 140px까지 줄어든다
    <CharacterFrame
      minHeight={140}
      className="max-h-65"
      backgroundUrl={ui("library.webp")}
    >
      <div className="relative w-full h-full flex items-end justify-center">
        {page === 1 ?
          <BookImage
            className="absolute bottom-0"
          /> : 
          <AnimalImage
            className="relative"
          />
        }
      </div>
    </CharacterFrame>
  );
}