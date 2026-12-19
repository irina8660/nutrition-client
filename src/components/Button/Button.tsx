import type { ReactNode } from "react";
import cn from "classnames";
import s from "./Button.module.scss";

interface IButtonProps {
  children: ReactNode;
  primary?: boolean;
  disabled?: boolean;
  loading?: boolean;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  className?: string;
  "aria-label"?: string;
}

export const Button: React.FC<IButtonProps> = ({
  children,
  primary = true,
  disabled = false,
  loading = false,
  onClick,
  type = "button",
  className,
  "aria-label": ariaLabel,
}) => {
  const isDisabled = disabled || loading;

  return (
    <button
      className={cn(
        s.button,
        primary ? s.primary : s.secondary,
        isDisabled && s.disabled,
        className,
      )}
      onClick={onClick}
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      aria-label={ariaLabel}
    >
      {loading ? <span className={s.spinner} aria-hidden /> : null}
      {children}
    </button>
  );
};
