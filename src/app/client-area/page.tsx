import { getTranslations } from "next-intl/server";
import styles from "../page.module.scss";

export default async function ClientAreaPage() {
  const t = await getTranslations("Header");

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>{t("clientArea")}</h1>
    </div>
  );
}
