"use client";

import {
  useState,
  type ChangeEvent,
  type FocusEvent,
  type FormEvent,
} from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/Button/Button";
import { Input } from "@/components/Input/Input";
import { useModalStore } from "@/store/modalStore";
import { ModalTypes } from "@/types/modalTypes";
import styles from "../AuthForm.module.scss";
import { authService } from "@/services/authService";
import { fetchUserInfo } from "@/services/userInfoService";
import { showAuthErrorToast } from "@/lib/showAuthErrorToast";

const SIGN_UP_FIELD_NAMES = [
  "name",
  "email",
  "password",
  "confirmPassword",
] as const;

type SignUpFieldName = (typeof SIGN_UP_FIELD_NAMES)[number];
type SignUpErrors = Partial<Record<SignUpFieldName, string>>;

const FIELD_TYPE: Record<SignUpFieldName, "text" | "email" | "password"> = {
  name: "text",
  email: "email",
  password: "password",
  confirmPassword: "password",
};

const INITIAL_VALUES: Record<SignUpFieldName, string> = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
};

// Standard email mask: local@domain.tld
const EMAIL_PATTERN = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
// Letters (any language) + hyphen + apostrophe variants
const NAME_PATTERN = /^[\p{L}'ʼ’\-]+$/u;
const PASSWORD_MIN_LENGTH = 8;
const HAS_LOWERCASE = /[a-z]/;
const HAS_UPPERCASE = /[A-Z]/;
const HAS_DIGIT = /\d/;

type SignUpFormProps = {
  showFooter?: boolean;
  onSwitch?: () => void;
};

export const SignUpForm = ({
  showFooter = true,
  onSwitch,
}: SignUpFormProps) => {
  const t = useTranslations("SignUp");
  const tAuth = useTranslations("AuthErrors");
  const openModal = useModalStore((state) => state.openModal);
  const closeModal = useModalStore((state) => state.closeModal);
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState<SignUpErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const getNameError = (value: string) => {
    const name = value.trim();
    if (!name) return t("errors.required");
    if (name.length < 2) return t("errors.nameMin");
    if (!NAME_PATTERN.test(name)) return t("errors.nameFormat");
    return undefined;
  };

  const getEmailError = (value: string) => {
    const email = value.trim();
    if (!email) return t("errors.required");
    if (!EMAIL_PATTERN.test(email)) return t("errors.email");
    return undefined;
  };

  const getPasswordError = (value: string) => {
    if (!value) return t("errors.required");
    if (value.length < PASSWORD_MIN_LENGTH) return t("errors.passwordMin");
    if (
      !HAS_LOWERCASE.test(value) ||
      !HAS_UPPERCASE.test(value) ||
      !HAS_DIGIT.test(value)
    ) {
      return t("errors.passwordStrength");
    }
    return undefined;
  };

  const getConfirmPasswordError = (
    password: string,
    confirmPassword: string,
  ) => {
    if (!confirmPassword) return t("errors.required");
    if (confirmPassword !== password) return t("errors.passwordMismatch");
    return undefined;
  };

  const isFormValid =
    !getNameError(values.name) &&
    !getEmailError(values.email) &&
    !getPasswordError(values.password) &&
    !getConfirmPasswordError(values.password, values.confirmPassword);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    const field = name as SignUpFieldName;

    setValues((prev) => ({ ...prev, [field]: value }));

    if (field === "password") {
      setErrors((prev) => ({ ...prev, password: getPasswordError(value) }));
      return;
    }

    if (field === "confirmPassword") {
      setErrors((prev) => ({ ...prev, confirmPassword: undefined }));
    }
  };

  const handleBlur = (event: FocusEvent<HTMLInputElement>) => {
    const field = event.target.name as SignUpFieldName;
    const value = event.target.value;

    if (field === "name") {
      setErrors((prev) => ({ ...prev, name: getNameError(value) }));
      return;
    }

    if (field === "email") {
      setErrors((prev) => ({ ...prev, email: getEmailError(value) }));
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors: SignUpErrors = {
      name: getNameError(values.name),
      email: getEmailError(values.email),
      password: getPasswordError(values.password),
      confirmPassword: getConfirmPasswordError(
        values.password,
        values.confirmPassword,
      ),
    };
    setErrors(nextErrors);

    const hasErrors = Object.values(nextErrors).some(Boolean);
    if (hasErrors || isSubmitting) return;

    setIsSubmitting(true);
    try {
      const payload = {
        name: values.name,
        email: values.email,
        password: values.password,
      };
      await authService.register(payload);
      await fetchUserInfo();
      closeModal();
    } catch (error) {
      showAuthErrorToast(error, tAuth, t("errors.submitFailed"));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      {SIGN_UP_FIELD_NAMES.map((name) => (
        <Input
          key={name}
          name={name}
          label={t(name)}
          type={FIELD_TYPE[name]}
          placeholder={t(`${name}Placeholder`)}
          required
          value={values[name]}
          onChange={handleChange}
          onBlur={name === "name" || name === "email" ? handleBlur : undefined}
          error={errors[name]}
          disabled={isSubmitting}
        />
      ))}

      <Button
        primary
        type="submit"
        disabled={!isFormValid}
        loading={isSubmitting}
      >
        {t("submit")}
      </Button>

      {showFooter ? (
        <p className={styles.footer}>
          {t("haveAccount")}{" "}
          <button
            type="button"
            className={styles.link}
            onClick={() => {
              if (onSwitch) onSwitch();
              else openModal(ModalTypes.logIn);
            }}
          >
            {t("goToLogIn")}
          </button>
        </p>
      ) : null}
    </form>
  );
};
