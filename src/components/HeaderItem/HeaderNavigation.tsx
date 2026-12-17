"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import cn from "classnames";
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
    key: "chat",
    href: "/chat",
  },
  {
    key: "booking",
    href: "/booking",
  },
  {
    key: "clientArea",
    href: "/client-area",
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

  return (
    <nav
      className={cn(s.nawWrapper, variant === "mobile" && s.mobile)}
      aria-label={t("navigation")}
    >
      {HEADER_MENU_ITEMS.map((item) => {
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
