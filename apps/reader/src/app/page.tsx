import { Button } from "@manga/ui";
import styles from "./page.module.scss";

export default function Home() {
  return (
    <main className={styles.main}>
      <div className={styles.content}>
        <p className={styles.eyebrow}>@manga/reader</p>
        <h1 className={styles.title}>Reader</h1>
        <p className={styles.lead}>
          Публичная часть платформы: каталог, чтение глав, профиль читателя.
        </p>
        <div className={styles.actions}>
          <Button>Смотреть каталог</Button>
        </div>
      </div>
    </main>
  );
}
