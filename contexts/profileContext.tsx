// /contexts/profileContext.tsx
// Contexto encargado del PERFIL de usuario

import { supabase } from "@/utils/supabase";
import React, {
  createContext,
  ReactNode,
  useState,
  useContext,
  useCallback,
  useEffect,
} from "react";
import { AuthContext } from "@/contexts/AuthContext";
import { decode as decodeBase64 } from "base64-arraybuffer";

// Estructura del registro en la tabla `profiles`
export interface ProfileData {
  id: string;
  email: string | null;
  name: string | null;
  username: string | null;
  bio?: string | null;
  location?: string | null;
  phone?: string | null;
  gender?: "Male" | "Female" | null;
  avatar_url?: string | null;
}

export interface UpdateProfilePayload {
  name?: string;
  username?: string;
  bio?: string;
  location?: string;
  phone?: string;
  gender?: "Male" | "Female";
  email?: string;
  avatar_url?: string | null;
}

interface ProfileContextProps {
  profile: ProfileData | null;
  isLoading: boolean;
  isSaving: boolean;
  refreshProfile: () => Promise<void>;
  updateProfile: (payload: UpdateProfilePayload) => Promise<void>;
  /**
   * Sube un avatar a Supabase Storage y retorna su URL pública.
   * Recibe el base64 de la imagen y, opcionalmente, la URI (para inferir extensión).
   */
  uploadAvatarFromBase64: (base64: string, avatarUri?: string | null) => Promise<string | null>;
}

export const ProfileContext = createContext({} as ProfileContextProps);

export const ProfileProvider = ({ children }: { children: ReactNode }) => {
  const { user } = useContext(AuthContext);
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const refreshProfile = useCallback(async () => {
    if (!user?.id) {
      setProfile(null);
      return;
    }
    setIsLoading(true);
    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .single();
    setIsLoading(false);

    if (error) throw new Error(error.message);
    setProfile(data as ProfileData);
  }, [user?.id]);

  useEffect(() => {
    refreshProfile().catch(() => {});
  }, [refreshProfile]);

  const updateProfile = useCallback(
    async (payload: UpdateProfilePayload) => {
      if (!user?.id) throw new Error("No hay usuario autenticado.");

      setIsSaving(true);
      const prev = profile;
      setProfile((p) => (p ? ({ ...p, ...payload } as ProfileData) : p));

      const { error } = await supabase
        .from("profiles")
        .update(payload)
        .eq("id", user.id);

      setIsSaving(false);
      if (error) {
        setProfile(prev);
        throw new Error(error.message);
      }
    },
    [user?.id, profile]
  );

  // ---------- Helpers privados (solo para el context) ----------
  const getFileExtFromUri = (uri?: string | null) => {
    if (!uri) return "jpg";
    const q = uri.split("?")[0];
    const dot = q.lastIndexOf(".");
    if (dot === -1) return "jpg";
    return q.substring(dot + 1).toLowerCase();
  };

  const guessContentType = (ext: string) => {
    switch (ext) {
      case "jpg":
      case "jpeg":
        return "image/jpeg";
      case "png":
        return "image/png";
      case "webp":
        return "image/webp";
      case "heic":
        return "image/heic";
      default:
        return `image/${ext}`;
    }
  };

  // ---------- Upload avatar a Storage ----------
  const uploadAvatarFromBase64 = useCallback(
  async (base64: string, avatarUri?: string | null): Promise<string | null> => {
    if (!base64 || !user?.id) return null;

    const ext = getFileExtFromUri(avatarUri);
    const contentType = guessContentType(ext);

    // 1) nombre único por timestamp
    const stamp = Date.now();
    const filePath = `${user.id}/avatar_${stamp}.${ext}`;

    const arrayBuffer = decodeBase64(base64);

    // (opcional) eliminar anteriores para no acumular
    try {
      const { data: list } = await supabase.storage.from("profileImages").list(user.id);
      const toRemove = (list ?? [])
        .filter((f) => f.name.startsWith("avatar_") && !f.name.endsWith(`${stamp}.${ext}`))
        .map((f) => `${user.id}/${f.name}`);
      if (toRemove.length) {
        await supabase.storage.from("profileImages").remove(toRemove);
      }
    } catch {}

    const { error: upErr } = await supabase.storage
      .from("profileImages")
      .upload(filePath, arrayBuffer, { contentType, upsert: false });
    if (upErr) throw upErr;

    const { data } = supabase.storage.from("profileImages").getPublicUrl(filePath);

    // 2) cache-busting extra por si el CDN guarda agresivo
    const publicUrl = data.publicUrl ? `${data.publicUrl}?v=${stamp}` : null;
    return publicUrl;
  },
  [user?.id]
);

  return (
    <ProfileContext.Provider
      value={{
        profile,
        isLoading,
        isSaving,
        refreshProfile,
        updateProfile,
        uploadAvatarFromBase64,
      }}
    >
      {children}
    </ProfileContext.Provider>
  );
};