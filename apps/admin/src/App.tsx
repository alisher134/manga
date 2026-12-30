import { Button } from "@manga/ui";
import "./App.css";

function App() {
  return (
    <main className="app-shell">
      <p className="eyebrow">@manga/admin</p>
      <h1>Admin</h1>
      <p className="lead">Административная панель: модерация, пользователи, настройки платформы.</p>
      <div style={{ marginTop: "1.5rem" }}>
        <Button size="sm" variant="ghost">
          Модерация
        </Button>
      </div>
    </main>
  );
}

export default App;
