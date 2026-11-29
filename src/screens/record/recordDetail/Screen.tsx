import { useParams } from "react-router";
import { TopBar } from "@/shared";
import View from "./View";
import { useRecordDetail } from "@/entities/record/data/queries";
import { useGoBack } from "@/shared/lib/useGoBack";
import { useT } from "@/shared/i18n";

export default function Screen() {
  const t = useT();
  const goBack = useGoBack("/record");
  const { recordId } = useParams<{ recordId: string }>();

  const { data: record, isLoading } = useRecordDetail(recordId)

  if (isLoading || !record) {
    return (
      <div className="flex flex-col h-full w-full">
        <TopBar
          title={t.record.title}
          onBack={goBack}
        />
        <div className="flex-1 flex items-center justify-center text-black/50">
          {t.common.loading}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full w-full min-h-0">
      <View
        key={record.id}
        record={record}
      />
    </div>
  );
}