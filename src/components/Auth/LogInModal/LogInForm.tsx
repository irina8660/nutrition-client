import { authService } from "@/services/authService";
import { useModalStore } from "@/store/modalStore";
import styles from "../AuthForm.module.scss";
import { useTranslations } from "next-intl";
import { ChangeEvent, FormEvent, useState } from "react";
import { Button } from "@/components/Button/Button";
import { Input } from "@/components/Input/Input";
import { ModalTypes } from "@/types/modalTypes";
import { type FocusEvent } from "react";
import { useAuthStore } from "@/store/authStore";
import { apiRoutes } from "@/api/apiRoutes";
import { instance } from "@/api/apiClient";
import { fetchUserInfo } from "@/services/userInfoService";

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

export const LogInForm = () => {
  const t = useTranslations("LogIn");
  const openModal = useModalStore((state) => state.openModal);
  const closeModal = useModalStore((store) => store.closeModal);
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState<LogInErrors>({});
  const setIsLoggedIn = useAuthStore((store) => store.setIsLoggedIn);
  const setUserInfo = useAuthStore((store) => store.setUserInfo);

  const getEmailError = (value: string) => {
    const email = value.trim();
    if (!email) return t("errors.required");
    if (!EMAIL_PATTERN.test(email)) return t("error.email");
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
      return t("passwordStrength");
    }
    return undefined;
  };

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
    if (hasErrors) return;

    try {
      const payload = {
        email: values.email,
        password: values.password,
      };
      await authService.logIn(payload);
      setIsLoggedIn(true);
      await fetchUserInfo();
      closeModal();
    } catch (error) {
      console.log(error);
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
      <h2 className={styles.title}>{t("title")}</h2>
      {LOG_IN_FIELD_NAMES.map((name) => (
        <Input
          key={name}
          name={name}
          label={name}
          type={FIELD_TYPE[name]}
          placeholder={t(`${name}Placeholder`)}
          required
          value={values[name]}
          onChange={handleChange}
          onBlur={name === "email" ? handleBlur : undefined}
          error={errors[name]}
        />
      ))}
      <Button primary type="submit">
        {t("submit")}
      </Button>
      <p className={styles.footer}>
        {t("haveAccount")}{" "}
        <button
          type="button"
          className={styles.link}
          onClick={() => openModal(ModalTypes.signUp)}
        >
          {t("goToSignUp")}
        </button>
      </p>
    </form>
  );
};
