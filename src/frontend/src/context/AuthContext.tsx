import { type ReactNode, createContext, useContext, useState } from "react";

const STORAGE_KEY = "furnishme_user";

interface StoredUser {
  email: string;
  name: string;
}

interface AuthContextValue {
  isAuthenticated: boolean;
  user: StoredUser | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function loadUser(): StoredUser | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as StoredUser) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<StoredUser | null>(loadUser);

  const login = async (email: string, _password: string): Promise<void> => {
    const stored: StoredUser = {
      email,
      name: email.split("@")[0] ?? email,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
    setUser(stored);
  };

  const logout = () => {
    localStorage.removeItem(STORAGE_KEY);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated: !!user,
        user,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
