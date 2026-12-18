import { useAuth } from "./AuthContext.tsx";

export function UserDetails() {
  const { user } = useAuth();

  return (
    <div className="details">
      <strong>Данные пользователя:</strong>{" "}
      {user ? `ID пользователя: ${user.id}` : "Нет данных пользователя"}
    </div>
  );
}
