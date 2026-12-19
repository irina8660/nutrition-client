import type { Metadata, Viewport } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getLocale } from "next-intl/server";
import { AppProviders } from "@/providers/AppProviders";
import "@/styles/globals.scss";
import Header from "@/components/Header/Header";
import { ModalsHandler } from "@/components/ModalsHandler/ModalsHandler";
import { Notifications } from "@/components/Notification/Notification";
import styles from "./layout.module.scss";

export const metadata: Metadata = {
  title: "Nutrition Client",
  description: "Nutrition platform client",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();

  return (
    <html lang={locale} data-theme="light">
      <body>
        <NextIntlClientProvider>
          <Notifications />
          <ModalsHandler />
          <div className={styles.shell}>
            <Header />
            <AppProviders>{children}</AppProviders>
          </div>
          <div id="modal-root" />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
