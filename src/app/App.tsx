import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router";
import { HomeScreen } from "@/screens";
import { useLanguage } from "@/shared/i18n";
import { AppProviders } from "./providers";
import StartGate from "./StartGate";
import ScreenSizeGate from "./ScreenSizeGate";

/**
 * 홈 외의 화면은 처음 들어갈 때 불러온다 (첫 로딩 번들 축소).
 * 같은 폴더의 화면들은 하나의 청크로 묶인다.
 */
const PrologueScreen = lazy(() => import("@/screens/prologue"));
const FeedScreen = lazy(() => import("@/screens/feed"));
const GrowthScreen = lazy(() => import("@/screens/growth"));
const EndingScreen = lazy(() => import("@/screens/ending"));
const SettingsScreen = lazy(() => import("@/screens/settings"));

const loadCollection = () => import("@/screens/collection");
const CollectionScreen = lazy(() => loadCollection().then((m) => ({ default: m.CollectionScreen })));
const JobJourneysScreen = lazy(() => loadCollection().then((m) => ({ default: m.JobJourneysScreen })));
const JourneyDetailScreen = lazy(() => loadCollection().then((m) => ({ default: m.JourneyDetailScreen })));
const JourneyRecordsScreen = lazy(() => loadCollection().then((m) => ({ default: m.JourneyRecordsScreen })));

const loadRecord = () => import("@/screens/record");
const RecordScreen = lazy(() => loadRecord().then((m) => ({ default: m.RecordScreen })));
const RecordDetailScreen = lazy(() => loadRecord().then((m) => ({ default: m.RecordDetailScreen })));
const RecordByDateScreen = lazy(() => loadRecord().then((m) => ({ default: m.RecordByDateScreen })));
const RecordByBookScreen = lazy(() => loadRecord().then((m) => ({ default: m.RecordByBookScreen })));
const BookRecordsScreen = lazy(() => loadRecord().then((m) => ({ default: m.BookRecordsScreen })));
const BookInfoScreen = lazy(() => loadRecord().then((m) => ({ default: m.BookInfoScreen })));

function App() {
  // 언어가 바뀌면 앱 전체를 다시 그려서 getT()로 읽는 문구(장르·직업 이름 등)까지 새 언어로 바뀌게 한다
  useLanguage();

  return (
    <ScreenSizeGate>
      <AppProviders>
        <BrowserRouter>
          <Suspense fallback={<div className="h-full w-full bg-[#F8EAD8]" />}>
            <Routes>
              <Route path="/" element={<StartGate/>}/>

              <Route path="/prologue" element={<PrologueScreen/>} />
              <Route path="/home" element={<HomeScreen />} />

              <Route path="/feed" element={<FeedScreen />} />
              <Route path="/growth" element={<GrowthScreen />} />

              <Route path="/record" element={<RecordScreen />} />
              <Route path="/record/:recordId" element={<RecordDetailScreen />} />

              <Route path="/record/by-date" element={<RecordByDateScreen />} />
              <Route path="/record/by-book" element={<RecordByBookScreen />} />
              <Route path="/record/by-book/:bookId" element={<BookRecordsScreen />} />

              <Route path="/book/:bookId" element={<BookInfoScreen />} />

              <Route path="/collection" element={<CollectionScreen />} />
              <Route path="/collection/jobs/:genre" element={<JobJourneysScreen />} />
              <Route path="/collection/journeys/:animalId" element={<JourneyDetailScreen />}/>
              <Route path="/collection/journeys/:animalId/records" element={<JourneyRecordsScreen />}/>
              <Route path="/collection/journeys/:animalId/records/:bookId" element={<JourneyRecordsScreen />}/>

              <Route path="/ending" element={<EndingScreen/>}/>
              <Route path="/settings" element={<SettingsScreen />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </AppProviders>
    </ScreenSizeGate>
  );
}

export default App;
