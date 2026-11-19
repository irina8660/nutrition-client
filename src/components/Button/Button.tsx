import cn from "classnames";
import s from "./Button.module.scss";

interface IButtonProps {
  children: string;
  primary?: boolean;
  disabled?: boolean;
  onClick: () => void;
}

export const Button: React.FC<IButtonProps> = ({
  children,
  primary = true,
  disabled = false,
  onClick,
}) => {
  return (
    <button
      className={cn(
        s.button,
        primary ? s.primary : s.secondary,
        disabled && s.disabled,
      )}
      onClick={onClick}
    >
      {children}
    </button>
  );
};
