import { Button } from "@manga/ui";
import "./App.css";

function App() {
  return (
    <main className="app-shell">
      <p className="eyebrow">@manga/creator-studio</p>
      <h1>Creator Studio</h1>
      <p className="lead">Кабинет автора: серии, главы, черновики и публикация.</p>
      <div style={{ marginTop: "1.5rem" }}>
        <Button variant="secondary">Новая серия</Button>
      </div>
    </main>
  );
}

export default App;
