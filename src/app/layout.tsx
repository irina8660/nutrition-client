import type { Metadata } from "next";
import { AppProviders } from "@/providers/AppProviders";
import "@/styles/globals.scss";
import Header from "@/components/Header/Header";
import { ModalsHandler } from "@/components/ModalsHandler/ModalsHandler";

export const metadata: Metadata = {
  title: "Nutrition Client",
  description: "Nutrition platform client",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" data-theme="light">
      <body>
        <ModalsHandler />
        <Header />
        <AppProviders>{children}</AppProviders>
        <div id="modal-root" />
      </body>
    </html>
  );
}
