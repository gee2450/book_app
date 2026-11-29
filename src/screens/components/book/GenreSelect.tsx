import { GENRES, genreLabel, type Genre } from "@/entities/book/model";

const GENRE_OPTIONS = GENRES.map((value) => ({ value, label: genreLabel[value] }));

export default function GenreSelect({
  value,
  onChange,
}: {
  value?: Genre;
  onChange: (value: Genre) => void;
}) {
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
      {GENRE_OPTIONS.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );
}
