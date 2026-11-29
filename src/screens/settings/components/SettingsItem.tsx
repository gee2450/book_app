import React from "react";

type Props = {
  label: string;
  htmlFor?: string;
  control: React.ReactNode;
  description?: React.ReactNode;
};

export default function SettingsItem({ label, htmlFor, control, description }: Props) {
  return (
    // 앞에 다른 항목이 있을 때만 위에 줄을 긋는다 (사이에 숨은 요소가 끼어도 줄이 안 생기거나 끊기지 않게)
    <div data-settings-item className="px-4 py-4 border-[#E9D2CA] [[data-settings-item]~&]:border-t">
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
