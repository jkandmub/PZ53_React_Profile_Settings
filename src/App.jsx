import { useState } from "react";
export default function App() {
  const [name, setName] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  // TODO 1: вычислите displayName, если строка пустая — Гость
  const displayName = name.trim() || "Гость";
  return (
    <main className="shell">
      <p className="eyebrow"></p>
      <h1>Настройки профиля</h1>
      {/* TODO 2: меняйте класс dark по darkMode */}
      <section className={"panel profile" + (darkMode ? " dark" : "")}>
        <h2>Дратути, {displayName}!</h2>
        <div className="field">
          <label htmlFor="name">Ваше имя</label>
          {/* TODO 3: реализуйте управляемое поле */}
          <input
            id="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Например, Чонгук Романович"
          />
        </div>
        <div className="toolbar">
          <button onClick={() => setDarkMode((prev) => !prev)}>Сменить тему</button>
          <button
          className="secondary"
          onClick={() => setShowDetails((prev) => !prev)}>
            {showDetails ? "Скрыть от плохих глазок" : "Подробнее"}
          </button>
        </div>
        {showDetails && (
          <div className="card">
            <strong>О профиле</strong>
            <p>Здесь можно настроить отображение учебного кабинета</p>
          </div>
        )}
        <p className="muted">Тема: {darkMode ? "темная" : "светлая"}</p>
      </section>
    </main>
  );
}
