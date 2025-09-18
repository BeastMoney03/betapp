// AuthContext.tsx
import { supabase } from "@/utils/supabase";
import { createContext, ReactNode, useEffect, useState } from "react";

interface RegisterPayload {
  name: string;
  username: string;
  email: string;
  password: string;
}

interface AuthContextProps {
  user: any;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  register: (payload: RegisterPayload) => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  // ✅ NEW: exponer función para actualizar la tabla profiles
  updateProfile: (payload: {
    name?: string;
    username?: string;
    bio?: string;
    location?: string;
    phone?: string;
    gender?: "Male" | "Female";
    email?: string;
  }) => Promise<void>;
}

export const AuthContext = createContext({} as AuthContextProps);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const getSession = async () => {
      setIsLoading(true);
      const { data } = await supabase.auth.getSession();
      if (data.session) setUser(data.session.user);
      setIsLoading(false);
    };
    getSession();

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    setIsLoading(false);
    if (error) throw new Error(error.message);
    setUser(data.user);
  };

  const logout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) throw new Error(error.message);
    setUser(null);
  };

  // ⬇️ Registro + creación/actualización de perfil
  const register = async ({ name, username, email, password }: RegisterPayload) => {
    setIsLoading(true);

    // 1) Crea el usuario en Auth
    const { data, error } = await supabase.auth.signUp({ email, password });
    if (error) {
      setIsLoading(false);
      throw new Error(error.message);
    }

    const userId = data.user?.id;
    if (!userId) {
      setIsLoading(false);
      throw new Error("No se recibió el ID del usuario.");
    }

    // 2) Inserta/actualiza el perfil en la tabla `profiles`
    const { error: upsertError } = await supabase
      .from("profiles")
      .upsert(
        {
          id: userId,   // debe referenciar a auth.users.id (uuid)
          name,
          username,
          email,
        },
        { onConflict: "id" } // por si vuelves a llamar y ya existe
      );

    setIsLoading(false);

    if (upsertError) throw new Error(upsertError.message);

    // setea el usuario en contexto (si no hay confirmación de correo, tendrás sesión inmediata)
    setUser(data.user);
  };

  const resetPassword = async (email: string) => {
    setIsLoading(true);
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: "myapp://reset",
    });
    setIsLoading(false);
    if (error) throw new Error(error.message);
  };

  // ✅ NEW: implementación updateProfile (actualiza la fila del usuario en `profiles`)
  const updateProfile: AuthContextProps["updateProfile"] = async (payload) => {
    if (!user?.id) throw new Error("No hay usuario autenticado.");
    setIsLoading(true);
    const { error } = await supabase
      .from("profiles")
      .update({ ...payload })
      .eq("id", user.id);
    setIsLoading(false);
    if (error) throw new Error(error.message);
    // Nota: mantenemos `user` como el objeto de Auth (no perfil) para no alterar tu lógica actual.
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        login,
        logout,
        register,
        resetPassword,
        // ✅ NEW: exponer updateProfile en el provider
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
