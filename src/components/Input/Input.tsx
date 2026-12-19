"use client";

import { useState, type ChangeEvent, type FocusEvent } from "react";
import cn from "classnames";
import { EyeIcon } from "@/components/icons/EyeIcon";
import { EyeOffIcon } from "@/components/icons/EyeOffIcon";
import { LockIcon } from "@/components/icons/LockIcon";
import { MailIcon } from "@/components/icons/MailIcon";
import { UserIcon } from "@/components/icons/UserIcon";
import styles from "./Input.module.scss";

type InputType = "text" | "email" | "password";

interface IInputProps {
  name: string;
  label: string;
  type?: InputType;
  placeholder?: string;
  value: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (event: FocusEvent<HTMLInputElement>) => void;
  required?: boolean;
  error?: string;
  disabled?: boolean;
}

const getFieldIcon = (name: string, type: InputType) => {
  if (type === "email" || name === "email") return MailIcon;
  if (type === "password") return LockIcon;
  if (name === "name") return UserIcon;
  return null;
};

export const Input: React.FC<IInputProps> = ({
  name,
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  onBlur,
  required = false,
  error,
  disabled = false,
}) => {
  const inputId = `input-${name}`;
  const isPassword = type === "password";
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const FieldIcon = getFieldIcon(name, type);

  const inputType = isPassword && isPasswordVisible ? "text" : type;

  return (
    <div className={cn(styles.field, error && styles.hasError)}>
      <div className={styles.control}>
        {FieldIcon ? <FieldIcon className={styles.icon} /> : null}

        <input
          id={inputId}
          className={cn(
            styles.input,
            FieldIcon && styles.inputWithIcon,
            isPassword && styles.inputWithToggle,
          )}
          name={name}
          type={inputType}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          required={required}
          disabled={disabled}
          aria-label={label}
          aria-required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${inputId}-error` : undefined}
        />

        {isPassword && (
          <button
            type="button"
            className={styles.toggle}
            onClick={() => setIsPasswordVisible((prev) => !prev)}
            aria-label={isPasswordVisible ? "Hide password" : "Show password"}
            aria-pressed={isPasswordVisible}
            disabled={disabled}
            tabIndex={-1}
          >
            {isPasswordVisible ? (
              <EyeIcon className={styles.toggleIcon} />
            ) : (
              <EyeOffIcon className={styles.toggleIcon} />
            )}
          </button>
        )}
      </div>

      {error && (
        <span id={`${inputId}-error`} className={styles.error} role="alert">
          {error}
        </span>
      )}
    </div>
  );
};
