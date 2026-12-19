"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";
import { useAuthStore } from "@/store/authStore";
import { useModalStore } from "@/store/modalStore";
import { defaultLocale, isLocale } from "@/i18n/config";
import { ModalTypes } from "@/types/modalTypes";
import { BulbIcon } from "@/components/icons/BulbIcon";
import { HOME_FACTS } from "./homeFacts";
import styles from "./page.module.scss";

const HERO_PRODUCE = [
  "/tetris/fruit-orange-slice.png",
  "/tetris/fruit-kiwi-slice.png",
  "/tetris/fruit-lemon-slice.png",
  "/tetris/veg-tomato-slice.png",
  "/tetris/veg-cabbage-slice.png",
];
export default function HomePage() {
  const t = useTranslations("Home");
  const locale = useLocale();
  const isLoggedIn = useAuthStore((state) => state.isLoggedIn);
  const openModal = useModalStore((state) => state.openModal);
  const [fact, setFact] = useState("");

  useEffect(() => {
    const facts = HOME_FACTS[isLocale(locale) ? locale : defaultLocale];
    setFact(facts[Math.floor(Math.random() * facts.length)] ?? "");
  }, [locale]);

  return (
    <div className={styles.page}>
      {isLoggedIn === true ? null : (
        <div className={styles.fact}>
          <p className={styles.factLabel}>
            <BulbIcon className={styles.factBulb} />
            {t("funFact")}
          </p>
          <p className={styles.banner}>{fact}</p>
        </div>
      )}

      <section className={styles.hero}>
        <div className={styles.copy}>
          <h1 className={styles.title}>
            {isLoggedIn === true ? t("secretTitle") : t("title")}
          </h1>
          <p className={styles.lead}>
            {isLoggedIn === true ? t("secretLead") : t("lead")}
          </p>
          <div className={styles.actions}>
            {isLoggedIn === true ? (
              <Link href="/tetris" className={styles.play}>
                {t("play")}
              </Link>
            ) : (
              <button
                type="button"
                className={styles.play}
                onClick={() => openModal(ModalTypes.signUp)}
              >
                {t("signup")}
              </button>
            )}
          </div>
        </div>

        <div className={styles.visual} aria-hidden="true">
          {HERO_PRODUCE.map((src) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={src} src={src} alt="" />
          ))}
        </div>
      </section>
    </div>
  );
}
