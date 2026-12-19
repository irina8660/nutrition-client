"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { FlyingFruits } from "@/components/FlyingFruits/FlyingFruits";
import { ProduceTetris } from "@/components/ProduceTetris/ProduceTetris";
import { useAuthStore } from "@/store/authStore";
import styles from "./page.module.scss";

export default function TetrisPage() {
  const router = useRouter();
  const isLoggedIn = useAuthStore((state) => state.isLoggedIn);

  useEffect(() => {
    if (isLoggedIn === false) {
      router.replace("/");
    }
  }, [isLoggedIn, router]);

  if (isLoggedIn !== true) {
    return null;
  }

  return (
    <div className={styles.page}>
      <FlyingFruits />
      <ProduceTetris />
    </div>
  );
}
