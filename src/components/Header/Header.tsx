"use client";

import { useEffect } from "react";
import { useTranslations } from "next-intl";
import cn from "classnames";
import HeaderNavigation from "../HeaderItem/HeaderNavigation";
import HeaderControls from "../HeaderControls/HeaderControls";
import { MenuIcon } from "@/components/icons/MenuIcon";
import { CloseIcon } from "@/components/icons/CloseIcon";
import { useUiStore } from "@/store/uiStore";
import { useIsBelow } from "@/hooks/useMediaQuery";
import s from "./Header.module.scss";

export default function Header() {
  const t = useTranslations("Header");
  const isMobile = useIsBelow("tabletS");
  const isSidebarOpen = useUiStore((state) => state.isSidebarOpen);
  const setSidebarOpen = useUiStore((state) => state.setSidebarOpen);
  const toggleSidebar = useUiStore((state) => state.toggleSidebar);

  useEffect(() => {
    if (!isMobile) {
      setSidebarOpen(false);
    }
  }, [isMobile, setSidebarOpen]);

  useEffect(() => {
    if (!isSidebarOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSidebarOpen(false);
      }
    };

    document.body.classList.add("menu-open");
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.classList.remove("menu-open");
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isSidebarOpen, setSidebarOpen]);

  return (
    <header className={s.headerWrapper}>
      <div className={s.bar}>
        <button
          type="button"
          className={s.menuToggle}
          onClick={toggleSidebar}
          aria-expanded={isSidebarOpen}
          aria-controls="mobile-nav"
          aria-label={isSidebarOpen ? t("closeMenu") : t("openMenu")}
        >
          {isSidebarOpen ? (
            <CloseIcon className={s.menuToggleIcon} />
          ) : (
            <MenuIcon className={s.menuToggleIcon} />
          )}
        </button>

        <div className={s.desktopNav}>
          <HeaderNavigation />
        </div>

        <HeaderControls />
      </div>

      <div
        className={cn(s.mobilePanel, isSidebarOpen && s.mobilePanelOpen)}
        id="mobile-nav"
        hidden={!isSidebarOpen}
      >
        <HeaderNavigation
          variant="mobile"
          onNavigate={() => setSidebarOpen(false)}
        />
      </div>

      {isSidebarOpen && (
        <button
          type="button"
          className={s.backdrop}
          aria-label={t("closeMenu")}
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </header>
  );
}
