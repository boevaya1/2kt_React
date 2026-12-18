import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

type User = {
  id: number;
  name: string;
};

type AuthContextType = {
  user: User | null;
  login: (name: string) => void; //принимает
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

type AuthProviderProps = {
  children: ReactNode;
};

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");//Пытаемся получить сохранённого пользователя из localStorage браузера

    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser) as User);//тип юзер
      } catch {
        localStorage.removeItem("user");
      }
    }
  }, []);

  function login(name: string) {
    const newUser: User = {
      id: Date.now(),
      name: name.trim(),
    };

    if (!newUser.name) return;
    setUser(newUser);
    localStorage.setItem("user", JSON.stringify(newUser));
  }

  function logout() {
    setUser(null);
    localStorage.removeItem("user");
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextType { //возвращает объект типа AuthContextType
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth должен использоваться внутри AuthProvider");
  }

  return context;
}