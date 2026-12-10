import type { ReactNode } from "react";
import cn from "classnames";
import s from "./Button.module.scss";

interface IButtonProps {
  children: ReactNode;
  primary?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
}

export const Button: React.FC<IButtonProps> = ({
  children,
  primary = true,
  disabled = false,
  onClick,
  type = "button",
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
    >
      {children}
    </button>
  );
};
