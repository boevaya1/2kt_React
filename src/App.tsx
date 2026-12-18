import { useAuth } from "./components/AuthContext.tsx";
import { LoginForm } from "./components/LoginForm.tsx";
import { UserInfo } from "./components/UserInfo.tsx";

function App() {
  const { user } = useAuth();//Получаем пользователя из контекста.

  return (
    <main className="container">
      <h1>Авторизация с Context API</h1>

      {user ? (
        <p className="status">Вы авторизованы</p>
      ) : (
        <p className="status">Вы не авторизованы</p>
      )}

      <LoginForm />
      <UserInfo />
    </main>
  );
}

export default App;