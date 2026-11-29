import { DeviceFrame } from "../components";
import { useNavigate } from "react-router";
import { ImagePanel } from "./components";
import { useEffect, useState } from "react";
import { TextButton } from "../components/button";
import PrologueContent from "./components/prologueText/PrologueContent";
import { useCreateAnimal } from "@/features/createAnimal/hooks/useCreateAnimal";
import { useT } from "@/shared/i18n";
import { isAppDataEmpty, useBackupImport } from "@/features/backup";
import { BackupImportDialogs } from "../components/backup";

const PrologueScreen = () => {
  const t = useT();
  const navigate = useNavigate();
  const [page, setPage] = useState<1 | 2 | 3>(1);
  const [name, setName] = useState("");
  const [isNameValid, setIsNameValid] = useState(false);

  const { mutate: createAnimal, isPending } = useCreateAnimal();

  // 엔딩 뒤 새 여정처럼 기록이 남아 있을 땐 숨긴다 (실수로 덮어쓰지 않게)
  const [canRestore, setCanRestore] = useState(false);
  useEffect(() => {
    let cancelled = false;
    isAppDataEmpty().then((empty) => {
      if (!cancelled) setCanRestore(empty);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const backupImport = useBackupImport({
    onImported: () => navigate("/", { replace: true }),
  });

  const startWithNewAnimal = () => {
    createAnimal(
      {
        name: name.trim(),
        type: "fox",
      },
      {
        onSuccess: () => {
          navigate("/", { replace: true });
        },
      }
    );
  };

  const goToNextPage = () => {
    setPage((prev) => {
      if (prev === 1) return 2;
      if (prev === 2) return 3;
      return 3;
    });
  };

  const handleClick = () => {
    if (page < 3) {
      goToNextPage();
      return;
    }

    if (!isNameValid || isPending) {
      return;
    }

    startWithNewAnimal();
  };

  const getButtonText = () => {
    switch (page) {
    case 1:
      return t.common.next;
    case 2:
      return t.prologue.ok;
    case 3:
      return isPending ? t.prologue.starting : t.prologue.start;
    default:
      return "";
    }
  };

  return (
    <DeviceFrame>
      <ImagePanel page={page} />

      <div className="flex flex-1 flex-col py-2 min-h-37.5 overflow-scroll">
        <PrologueContent
          key={page}
          page={page}
          name={name}
          onChangeName={setName}
          onValidNameChange={setIsNameValid}
        />
      </div>

      <TextButton
        text={getButtonText()}
        onClick={handleClick}
        disabled={(page === 3 && !isNameValid) || isPending}
      />

      {page === 1 && canRestore && (
        <button
          type="button"
          onClick={backupImport.pickFile}
          disabled={backupImport.busy}
          className="mx-auto mt-1 px-3 py-1 text-sm font-semibold text-[#7A5A50] underline underline-offset-4 active:opacity-60 disabled:opacity-50"
        >
          {t.prologue.restoreFromBackup}
        </button>
      )}
      <BackupImportDialogs state={backupImport} hideOverwriteNotice />
    </DeviceFrame>
  );
};

export default PrologueScreen;