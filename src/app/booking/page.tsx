import { getTranslations } from "next-intl/server";
import styles from "../page.module.scss";

export default async function BookingPage() {
  const t = await getTranslations("Header");

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>{t("booking")}</h1>
    </div>
  );
}
