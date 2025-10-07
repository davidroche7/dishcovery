import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode
} from "react";
import { sessionAgent, type SessionUser } from "./sessionAgent";

type SessionState =
  | { status: "loading" }
  | { status: "unauthenticated" }
  | { status: "authenticated"; user: SessionUser };

type SessionContextValue = {
  state: SessionState;
  isAuthenticated: boolean;
  user: SessionUser | null;
  register: (input: { username: string; email: string; password: string }) => Promise<void>;
  login: (input: { username: string; password: string }) => Promise<void>;
  logout: () => void;
  toggleVisitedCountry: (iso2: string) => Promise<void>;
};

const SessionContext = createContext<SessionContextValue | undefined>(undefined);

export const SessionProvider = ({ children }: { children: ReactNode }) => {
  const [state, setState] = useState<SessionState>({ status: "loading" });

  useEffect(() => {
    const current = sessionAgent.getCurrentUser();
    if (current) {
      setState({ status: "authenticated", user: current });
    } else {
      setState({ status: "unauthenticated" });
    }
  }, []);

  const register = useCallback(async (input: { username: string; email: string; password: string }) => {
    const user = await sessionAgent.register(input);
    setState({ status: "authenticated", user });
  }, []);

  const login = useCallback(async (input: { username: string; password: string }) => {
    const user = await sessionAgent.login(input);
    setState({ status: "authenticated", user });
  }, []);

  const logout = useCallback(() => {
    sessionAgent.logout();
    setState({ status: "unauthenticated" });
  }, []);

  const toggleVisitedCountry = useCallback(async (iso2: string) => {
    const updatedUser = await sessionAgent.toggleVisitedCountry(iso2);
    setState({ status: "authenticated", user: updatedUser });
  }, []);

  const value = useMemo<SessionContextValue>(
    () => ({
      state,
      isAuthenticated: state.status === "authenticated",
      user: state.status === "authenticated" ? state.user : null,
      register,
      login,
      logout,
      toggleVisitedCountry
    }),
    [state, register, login, logout, toggleVisitedCountry]
  );

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
};

export const useSession = () => {
  const context = useContext(SessionContext);
  if (!context) {
    throw new Error("useSession must be used within a SessionProvider");
  }
  return context;
};
