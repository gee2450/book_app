import React from "react";

type Props = {
  label: string;
  htmlFor?: string;
  control: React.ReactNode;
  description?: React.ReactNode;
};

export default function SettingsItem({ label, htmlFor, control, description }: Props) {
  return (
    <div className="px-4 py-4">
      <div className="flex items-center justify-between gap-3">
        <label htmlFor={htmlFor} className="text-base font-bold text-[#3B2A1A]">
          {label}
        </label>
        {control}
      </div>

      {description && <p className="mt-2 text-sm text-[#7A5A50]">{description}</p>}
    </div>
  );
}
