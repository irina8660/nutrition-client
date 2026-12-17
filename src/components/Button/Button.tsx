import type { ReactNode } from "react";
import cn from "classnames";
import s from "./Button.module.scss";

interface IButtonProps {
  children: ReactNode;
  primary?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  "aria-label"?: string;
}

export const Button: React.FC<IButtonProps> = ({
  children,
  primary = true,
  disabled = false,
  onClick,
  type = "button",
  "aria-label": ariaLabel,
}) => {
  return (
    <button
      className={cn(
        s.button,
        primary ? s.primary : s.secondary,
        disabled && s.disabled,
      )}
      onClick={onClick}
      type={type}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
};
