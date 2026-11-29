import { GENRES, type Genre } from "@/entities/book/model";
import { useT } from "@/shared/i18n";

export default function GenreSelect({
  value,
  onChange,
}: {
  value?: Genre;
  onChange: (value: Genre) => void;
}) {
  const t = useT();
  return (
    <select
      title="genre-select"
      className={[
        "w-full",
        "text-base",
        "text-[#3B2A1A] placeholder:text-[#3B2A1A]/60",
        "bg-transparent",
        "outline-none",
        "border rounded border-black/40 py-1.5 pl-1",
      ].join(" ")}
      value={value ?? ""}
      onChange={(e) => onChange(e.target.value as Genre)}
    >
      {GENRES.map((genre) => (
        <option key={genre} value={genre}>
          {t.genre[genre]}
        </option>
      ))}
    </select>
  );
}
