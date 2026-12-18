import { useState } from "react";
import { useAuth } from "./AuthContext.tsx";

export function LoginForm() {
  const [name, setName] = useState("");
  const { user, login, logout } = useAuth();

  function handleLogin() {
    if (name.trim()) {
      login(name); //вызываем функцию для входа
      setName("");
    }
  }

  return (
    <section className="card">
      <h2>Вход</h2>

      {user ? (
        <button onClick={logout}>Выйти</button>
      ) : (
        <div className="form">
          <input
            value={name}
            onChange={(event) => setName(event.target.value)}//получает введённый текст
            placeholder="Введите имя"
          />
          <button onClick={handleLogin}>Войти</button>
        </div>
      )}
    </section>
  );
}