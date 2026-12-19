import { authService } from "@/services/authService";
import { useModalStore } from "@/store/modalStore";
import styles from "../AuthForm.module.scss";
import { useTranslations } from "next-intl";
import { ChangeEvent, FormEvent, useState } from "react";
import { Button } from "@/components/Button/Button";
import { Input } from "@/components/Input/Input";
import { ModalTypes } from "@/types/modalTypes";
import { type FocusEvent } from "react";
import { fetchUserInfo } from "@/services/userInfoService";
import { showAuthErrorToast } from "@/lib/showAuthErrorToast";

const LOG_IN_FIELD_NAMES = ["email", "password"] as const;

type LogInFieldName = (typeof LOG_IN_FIELD_NAMES)[number];
type LogInErrors = Partial<Record<LogInFieldName, string>>;

const FIELD_TYPE: Record<LogInFieldName, "email" | "password"> = {
  email: "email",
  password: "password",
};

const INITIAL_VALUES: Record<LogInFieldName, string> = {
  email: "",
  password: "",
};

const EMAIL_PATTERN = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const PASSWORD_MIN_LENGTH = 8;
const HAS_LOWERCASE = /[a-z]/;
const HAS_UPPERCASE = /[A-Z]/;
const HAS_DIGIT = /\d/;

type LogInFormProps = {
  showFooter?: boolean;
  onSwitch?: () => void;
};

export const LogInForm = ({
  showFooter = true,
  onSwitch,
}: LogInFormProps) => {
  const t = useTranslations("LogIn");
  const tAuth = useTranslations("AuthErrors");
  const openModal = useModalStore((state) => state.openModal);
  const closeModal = useModalStore((store) => store.closeModal);
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState<LogInErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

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

  const isFormValid =
    !getEmailError(values.email) && !getPasswordError(values.password);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    const field = name as LogInFieldName;

    setValues((prev) => ({ ...prev, [field]: value }));

    if (field === "email") {
      setErrors((prev) => ({ ...prev, email: getEmailError(value) }));
    }
    if (field === "password") {
      setErrors((prev) => ({ ...prev, password: getPasswordError(value) }));
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextError: LogInErrors = {
      email: getEmailError(values.email),
      password: getPasswordError(values.password),
    };
    setErrors(nextError);

    const hasErrors = Object.values(nextError).some(Boolean);
    if (hasErrors || isSubmitting) return;

    setIsSubmitting(true);
    try {
      const payload = {
        email: values.email,
        password: values.password,
      };
      await authService.logIn(payload);
      await fetchUserInfo();
      closeModal();
    } catch (error) {
      showAuthErrorToast(error, tAuth, t("errors.submitFailed"));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBlur = (event: FocusEvent<HTMLInputElement>) => {
    const field = event.target.name as LogInFieldName;
    const value = event.target.value;

    if (field === "email") {
      setErrors((prev) => ({ ...prev, email: getEmailError(value) }));
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      {LOG_IN_FIELD_NAMES.map((name) => (
        <Input
          key={name}
          name={name}
          label={t(name)}
          type={FIELD_TYPE[name]}
          placeholder={t(`${name}Placeholder`)}
          required
          value={values[name]}
          onChange={handleChange}
          onBlur={name === "email" ? handleBlur : undefined}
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
              else openModal(ModalTypes.signUp);
            }}
          >
            {t("goToSignUp")}
          </button>
        </p>
      ) : null}
    </form>
  );
};
