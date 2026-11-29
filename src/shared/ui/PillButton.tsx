import React from "react";
import { pillClassName, type PillVariant } from "../style/pill";

type Props = {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  variant?: PillVariant;
  className?: string;
};

export default function PillButton({
  children,
  onClick,
  disabled,
  variant = "default",
  className = "",
}: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={pillClassName(variant, className)}
    >
      {children}
    </button>
  );
}
