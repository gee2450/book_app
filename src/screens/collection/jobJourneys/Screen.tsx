import TopBar from "@/shared/TobBar";
import { useLocation, useNavigate, useParams } from "react-router";
import { CollectionFrame, DividerText } from "../components";
import { ANIMAL_JOB_APPEARANCE } from "@/entities/animal/model/jobAppearance";
import type { AnimalType } from "@/entities/animal/model/types";
import ListItem from "./components/ListItem";
import type { JourneySummary } from "@/entities/journey/model/types";
import { GENRE, type Genre } from "@/entities/book/model";
import { useGenreJourneysList } from "@/entities/journey/data/queries";
import { ui } from "@/assets/images";
import { useGoBack } from "@/shared/lib/useGoBack";
import { useT } from "@/shared/i18n";


type ScreenLocationState = {
  genre?: Genre;
  animal?: AnimalType;
};

const DEFAULT_GENRE: Genre = GENRE.Literature;
const DEFAULT_ANIMAL: AnimalType = "fox";

const Screen = () => {
  const t = useT();
  const navigate = useNavigate();
  const goBack = useGoBack("/collection");

  const { genre: paramGenre } = useParams<{ genre?: Genre }>();
  const location = useLocation() as { state: ScreenLocationState | null };

  const stateGenre = location.state?.genre;
  const stateAnimal = location.state?.animal;

  const genre: Genre = paramGenre ?? stateGenre ?? DEFAULT_GENRE;
  const animalType: AnimalType = stateAnimal ?? DEFAULT_ANIMAL;

  const job = ANIMAL_JOB_APPEARANCE[animalType][genre];
  const jobLabel = job.name;

  const {data} = useGenreJourneysList(genre, animalType);

  const journeys = data?.journeys ?? [];
  const metCount = data?.metCount ?? 0;

  const handleCardClick = (journeyId: string, journey: JourneySummary) => {
    navigate(`/collection/journeys/${journeyId}`, { state: { animalType, genre, journey } });
  }

  return (
    <div className="flex flex-col h-full w-full min-h-0">
      <TopBar title={jobLabel} onBack={goBack} />
      <CollectionFrame>
        <div className="h-full flex flex-col flex-1 gap-2">
          <div className="w-full flex flex-col items-center gap-2">
            <img
              src={ui('divider.webp')}
              alt="divider"
              className="w-[70%] pointer-events-none"
              style={{ imageRendering: "pixelated" }}
            />
            <div className="flex flex-col w-full items-center">
              <span className="text-lg font-bold">{jobLabel}</span>
              <DividerText>{t.collection.totalMet(metCount)}</DividerText>
            </div>
          </div>

          <div className="flex flex-col overflow-y-scroll mb-10 pr-1">
            {journeys.map((journey, idx) => (
              <ListItem
                key={journey.animalInfo.id}
                journey={journey}
                animalType={animalType}
                genre={genre}
                index={idx}
                onClick={() =>
                  handleCardClick(journey.animalInfo.id, journey)
                }
              />
            ))}
          </div>
        </div>
      </CollectionFrame>
    </div>
  );
};

export default Screen;
