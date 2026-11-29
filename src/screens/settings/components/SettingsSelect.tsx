import { pillClassName } from "@/shared";

type Option<T extends string | number> = {
  value: T;
  label: string;
};

type Props<T extends string | number> = {
  id?: string;
  value: T;
  options: readonly Option<T>[];
  onChange: (value: T) => void;
};

export default function SettingsSelect<T extends string | number>({
  id,
  value,
  options,
  onChange,
}: Props<T>) {
  return (
    <select
      id={id}
      value={value}
      onChange={(e) => {
        // option의 값은 항상 문자열이라, 원래 값(숫자일 수 있음)으로 되찾는다
        const picked = options.find((o) => String(o.value) === e.target.value);
        if (picked) onChange(picked.value);
      }}
      className={pillClassName("default", "outline-none")}
    >
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );
}
