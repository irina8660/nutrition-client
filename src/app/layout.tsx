import type { Metadata } from "next";
import { AppProviders } from "@/providers/AppProviders";
import "@/styles/globals.scss";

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
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
