import { TopBar } from "@/shared";
import { useNavigate, useParams } from "react-router";
import { CollectionFrame, DividerText, JourneyTitle } from "../components";
import { ANIMAL_JOB_APPEARANCE } from "@/entities/animal/model/jobAppearance";
import { OneLine, BookList, BookListItem } from "./components";
import { useJourney } from "@/entities/journey/data/queries";
import { useGoBack } from "@/shared/lib/useGoBack";
import { useT } from "@/shared/i18n";


const Screen = () => {
  const t = useT();
  const navigate = useNavigate();
  const goBack = useGoBack("/collection");
  const { animalId } = useParams<{ animalId?: string }>();
  
  const { data: journey } = useJourney(animalId || null);

  if (!journey) return;

  const animalType = journey.animalInfo.type;
  const genre = journey.favoriteGenre;

  const job = ANIMAL_JOB_APPEARANCE[animalType][genre];
  const jobLabel = job.name;

  const imgUrl = ANIMAL_JOB_APPEARANCE[animalType][genre].imgUrl;

  return (
    <div className="flex flex-col h-full w-full min-h-0">
      <TopBar title={jobLabel} onBack={goBack} />
      <CollectionFrame>
        <div className="min-h-0 w-full flex flex-1 flex-col items-center gap-2 mb-5 overflow-y-scroll">
          <JourneyTitle
            jobLabel={jobLabel}
            animalName={journey.animalInfo.name}
            startedAt={journey.startedAt}
            endedAt={journey.endedAt}
          />
          <img
            src={imgUrl}
            alt={journey.animalInfo.id}
            className="
              w-30
              object-contain
              pointer-events-none
              select-none
            "
            style={{ imageRendering: "pixelated" }}
          />
          <OneLine>{t.collection.recordCount(journey.totalRecordCnt)}</OneLine>
          <DividerText>{t.collection.eatenStories}</DividerText>
          <BookList className="mb-2">
            {journey.records.map((b) => (
              <BookListItem
                key={b.id}
                book={b}
                onClick={() => navigate(`/collection/journeys/${journey.animalInfo.id}/records/${b.id}`)}
              />
            ))}
          </BookList>
          <OneLine onClick={() => navigate(`/collection/journeys/${journey.animalInfo.id}/records`)}>
            <div className="w-full text-center">{t.collection.seeAllRecords(journey.animalInfo.name)}</div>
          </OneLine>
        </div>

      </CollectionFrame>
    </div>
  );
};

export default Screen;
