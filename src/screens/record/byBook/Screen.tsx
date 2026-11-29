import { useLocation, useNavigate } from "react-router";
import View from "./View";
import { useList } from "./useList";
import type { BookDetailInfo } from "@/entities/book/model/types";
import type { TabId } from "../main/Record";
import { useGoBack } from "@/shared/lib/useGoBack";

export default function Screen() {
  const navigate = useNavigate();
  const goBack = useGoBack("/record");
  const location = useLocation() as { state?: { scope?: TabId } };
  const { items, totalCount, isLoading, hasMore, loadMore } = useList(location.state?.scope);

  const onItemClick = (book: BookDetailInfo) => {
    navigate(`/record/by-book/${book.id}`, { state: { scope: location.state?.scope, book } });
  };

  return (
    <View
      items={items}
      totalCount={totalCount}
      isLoading={isLoading}
      hasMore={hasMore}
      loadMore={loadMore}
      onBack={goBack}
      onItemClick={onItemClick}
    />
  );
}
