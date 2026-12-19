"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import cn from "classnames";
import { useAuthStore } from "@/store/authStore";
import s from "./HeaderNavigation.module.scss";

const HEADER_MENU_ITEMS = [
  {
    key: "home",
    href: "/",
  },
  {
    key: "products",
    href: "/products",
  },
  {
    key: "booking",
    href: "/booking",
  },
  {
    key: "clientArea",
    href: "/client-area",
  },
  {
    key: "tetris",
    href: "/tetris",
  },
] as const;

const isActivePath = (pathname: string, href: string) => {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname === href || pathname.startsWith(`${href}/`);
};

type HeaderNavigationProps = {
  variant?: "desktop" | "mobile";
  onNavigate?: () => void;
};

export default function HeaderNavigation({
  variant = "desktop",
  onNavigate,
}: HeaderNavigationProps) {
  const pathname = usePathname();
  const t = useTranslations("Header");
  const isLoggedIn = useAuthStore((state) => state.isLoggedIn);
  const items = HEADER_MENU_ITEMS.filter(
    (item) => item.key !== "tetris" || isLoggedIn === true,
  );

  return (
    <nav
      className={cn(s.nawWrapper, variant === "mobile" && s.mobile)}
      aria-label={t("navigation")}
    >
      {items.map((item) => {
        const isActive = isActivePath(pathname, item.href);

        return (
          <Link
            key={item.key}
            href={item.href}
            className={cn(s.HeaderMenuItem, isActive && s.active)}
            aria-current={isActive ? "page" : undefined}
            onClick={onNavigate}
          >
            {t(item.key)}
          </Link>
        );
      })}
    </nav>
  );
}
