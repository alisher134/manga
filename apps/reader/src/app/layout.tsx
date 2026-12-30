import type { Metadata } from "next";
import "@manga/ui/styles";
import styles from "./layout.module.scss";
import "./globals.scss";

export const metadata: Metadata = {
  title: "Manga Reader",
  description: "Публичная часть платформы — каталог и чтение",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ru" className={styles.html}>
      <body>{children}</body>
    </html>
  );
}
