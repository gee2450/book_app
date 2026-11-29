/** <button>이 아닌 <a>·<select>에도 같은 모양을 입히려고 클래스로 따로 둔다 */

export type PillVariant = "default" | "primary" | "danger";

const BASE = [
  "shrink-0 rounded-full px-4 py-2 text-base font-bold",
  "active:scale-95 transition-transform",
  "disabled:opacity-50 disabled:active:scale-100",
].join(" ");

const VARIANT: Record<PillVariant, string> = {
  default: [
    "bg-[#FFFBF9] text-[#4C342E]",
    "shadow-[inset_0_1px_0_rgba(255,255,255,0.9),inset_0_-2px_0_rgba(142,88,33,0.22),0_1px_3px_rgba(95,44,4,0.25)]",
  ].join(" "),
  primary: [
    "bg-[#EBBB6A] text-[#3B2A1A]",
    "shadow-[inset_0_1px_0_rgba(255,245,220,0.8),inset_0_-2px_0_rgba(142,88,33,0.35),0_1px_3px_rgba(95,44,4,0.3)]",
  ].join(" "),
  danger: [
    "bg-[#CC4A3F] text-white",
    "shadow-[inset_0_1px_0_rgba(255,205,195,0.6),inset_0_-2px_0_rgba(90,20,10,0.35),0_1px_3px_rgba(95,44,4,0.3)]",
  ].join(" "),
};

export function pillClassName(variant: PillVariant = "default", extra = "") {
  return [BASE, VARIANT[variant], extra].filter(Boolean).join(" ");
}

export const INSET_PANEL_CLASS = [
  "bg-[#FAEDE8]",
  "shadow-[inset_0_2px_5px_rgba(110,58,48,0.28),inset_0_0_0_1px_rgba(160,110,98,0.3),0_1px_0_rgba(255,255,255,0.7)]",
].join(" ");
