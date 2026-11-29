import { useState } from "react";
import { AnimatePresence } from "motion/react";

import { pillClassName } from "@/shared";
import { useT } from "@/shared/i18n";
import ConfirmDialog from "./ConfirmDialog";

export default function View() {
  const t = useT();
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={pillClassName("danger", "w-full py-3 active:scale-[0.98]")}
      >
        {t.settings.data.reset}
      </button>

      <AnimatePresence>{open && <ConfirmDialog onClose={() => setOpen(false)} />}</AnimatePresence>
    </>
  );
}
