import PrologueText from "./PrologueText";
import NameInput from "./NameInput";
import { useT } from "@/shared/i18n";

type Props = {
  page: 1 | 2 | 3;
  name: string;
  onChangeName: (value: string) => void;
  onValidNameChange?: (isValid: boolean) => void;
};

const PrologueContent = ({
  page,
  name,
  onChangeName,
  onValidNameChange,
}: Props) => {
  const t = useT();
  if (page === 1) {
    return (
      <div className="flex flex-1 flex-col justify-center">
        <PrologueText
          lines={t.prologue.page1}
        />
      </div>
    );
  }

  if (page === 2) {
    return (
      <div className="flex flex-1 flex-col justify-center">
        <PrologueText
          lines={t.prologue.page2}
        />
      </div>
    );
  }

  return (
    <div className="flex w-full flex-col items-center gap-4 text-center">
      <NameInput
        value={name}
        maxLength={10}
        placeholder={t.prologue.namePlaceholder}
        onChange={onChangeName}
        onValidChange={onValidNameChange}
      />

      <PrologueText
        lines={t.prologue.page3}
      />
    </div>
  );
};

export default PrologueContent;