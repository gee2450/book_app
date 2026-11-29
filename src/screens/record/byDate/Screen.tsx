import { useLocation, useNavigate } from "react-router";
import View from "./View";
import { useList } from "./useList";
import type { TabId } from "../main/Record";
import { useGoBack } from "@/shared/lib/useGoBack";

export default function Screen() {
  const navigate = useNavigate();
  const goBack = useGoBack("/record");
  const location = useLocation() as { state?: { scope?: TabId } };

  const { items, isLoading, hasMore, loadMore } = useList(location.state?.scope || "allJourney");
  
  return (
    <View
      onBack={goBack}
      items={items}
      scope={location.state?.scope || "allJourney"}
      isLoading={isLoading}
      hasMore={hasMore}
      loadMore={loadMore}
      onItemClick={(item) => {
        navigate(`/record/${item.id}`);
      }}
    />
  );
}
