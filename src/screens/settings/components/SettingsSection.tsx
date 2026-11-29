import React from "react";
import { INSET_PANEL_CLASS } from "@/shared";

type Props = {
  title: string;
  children: React.ReactNode;
};

export default function SettingsSection({ title, children }: Props) {
  return (
    <section>
      <h2 className="mb-1.5 pl-1 text-lg leading-tight font-black text-[#3B2A1A]">{title}</h2>

      <div className={`rounded-2xl divide-y divide-[#E9D2CA] ${INSET_PANEL_CLASS}`}>
        {children}
      </div>
    </section>
  );
}
