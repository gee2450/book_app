import { TopBar } from "@/shared";
import type { BookInfo } from "@/entities/book/model/types";
import { EditButton, SaveButton } from "@/screens/record/components";
import { Frame } from "../components";
import { useState } from "react";
import EditView from "./EditView";
import ReadView from "./ReadView";
import { useGoBack } from "@/shared/lib/useGoBack";
import { useT } from "@/shared/i18n";


export default function View({book, onSave}: {
    book: BookInfo, 
    onSave: (book: BookInfo) => void,
  }) {
  const t = useT();
  const goBack = useGoBack(`/record/by-book/${book.id}`);

  const [isEditing, setIsEditing] = useState(false);
  const [draftBook, setDraftBook] = useState<BookInfo>(book);

  const handleClickEdit = () => {
    setIsEditing(true);
  };

  const handleClickSave = () => {
    if (draftBook.title == "") {
      return;
    }

    setIsEditing(false);
    onSave(draftBook);
  };

  return (
    <>
      <TopBar
        title={t.bookInfo.title}
        onBack={goBack}
        rightActions={
          isEditing ? (
            <SaveButton onClick={handleClickSave} />
          ) : (
            <EditButton onClick={handleClickEdit} />
          )
        }
      />
      <Frame>
        <div className="flex flex-col gap-4 overflow-y-scroll">
          {isEditing ? (
            <EditView
              key={book.id}
              book={draftBook}
              onChange={setDraftBook}
            /> ) : (
            <ReadView
              book={book}
            />
          )}
        </div>
      </Frame>
    </>
  );
}
