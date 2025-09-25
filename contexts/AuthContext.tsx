import { supabase } from "@/utils/supabase";
import { createContext, ReactNode, useEffect, useMemo, useState } from "react";

// Data types
interface RegisterPayload {
  name: string;
  username: string;
  email: string;
  password: string;
}

// API expuesta por el contexto
interface AuthContextShape {
  user: any;              // objeto auth.user
  isLoading: boolean;     // bandera general para acciones de auth
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  register: (payload: RegisterPayload) => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
}

// Contexto de autenticación
export const AuthContext = createContext({} as AuthContextShape);

// Proveedor del contexto
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    let mounted = true;
    (async () => {
      setIsLoading(true);
      const { data } = await supabase.auth.getSession();
      if (!mounted) return;
      if (data.session) setUser(data.session.user);
      setIsLoading(false);
    })();

    const { data: sub } = supabase.auth.onAuthStateChange((_evt, session) => {
      setUser(session?.user ?? null);
    });
    
    return () => {
      mounted = false;
      sub.subscription.unsubscribe();
    };
  }, []);

  // Login function
  const login: AuthContextShape["login"] = async (email, password) => {
    if (!email || !password) throw new Error("Ingresa email y contraseña.");
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) throw new Error(error.message);
    setUser(data.user);
  };

  // Logout function
  const logout: AuthContextShape["logout"] = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) throw new Error(error.message);
    setUser(null);
  };

  // Register function
  const register: AuthContextShape["register"] = async ({ name, username, email, password }) => {
    if (!name || !username || !email || !password) throw new Error("Completa todos los campos.");

    // 1) Crea el usuario en Auth
    const { data, error } = await supabase.auth.signUp({ email, password });
    if (error) throw new Error(error.message);

    const userId = data.user?.id;
    if (!userId) throw new Error("No se recibió el ID del usuario.");

    // 2) Inserta/actualiza el perfil en la tabla `profiles` (solo datos básicos)
    const { error: upsertError } = await supabase
      .from("profiles")
      .upsert({ id: userId, name, username, email }, { onConflict: "id" });
    if (upsertError) throw new Error(upsertError.message);

    // Si no hay verificación de correo, ya habrá sesión activa
    setUser(data.user);
  };

  // Reset Password function
  const resetPassword: AuthContextShape["resetPassword"] = async (email) => {
    if (!email) throw new Error("Ingresa tu email.");
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: "myapp://reset", // ajusta si usas deep links
    });

    if (error) throw new Error(error.message);
  };

  const value = useMemo(
    () => ({ user, isLoading, login, logout, register, resetPassword }),
    [user, isLoading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}