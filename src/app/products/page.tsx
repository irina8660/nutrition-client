import { getTranslations } from "next-intl/server";
import styles from "../page.module.scss";

export default async function ProductsPage() {
  const t = await getTranslations("Header");

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>{t("products")}</h1>
    </div>
  );
}
