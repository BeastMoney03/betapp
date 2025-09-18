// app/(tabs)/profile.tsx
import { AuthContext } from "@/contexts/AuthContext";
import { supabase } from "@/utils/supabase";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { useContext, useEffect, useState } from "react";
import { ActivityIndicator, Alert, Modal, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

type Profile = {
  id: string;
  email: string | null;
  name: string | null;
  username: string | null;
  bio?: string | null;
  location?: string | null;
  phone?: string | null;
  gender?: "Male" | "Female" | null;
};

export default function ProfileScreen() {

  const { user, updateProfile } = useContext(AuthContext); // ⬅️ usamos updateProfile del Auth
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Datos actuales (vista)
  const [profile, setProfile] = useState<Profile | null>(null);

  // Datos editables (modal)
  const [editVisible, setEditVisible] = useState(false);
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [bio, setBio] = useState("");
  const [location, setLocation] = useState("");
  const [phone, setPhone] = useState("");
  const [gender, setGender] = useState<"Male" | "Female">("Male");

  // Cargar perfil
  useEffect(() => {
    const fetchProfile = async () => {
      if (!user?.id) return;
      setLoading(true);
      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .single();
      if (error) {
        console.error(error);
        Alert.alert("Error", "No se pudo cargar tu perfil.");
      } else {
        const p = data as Profile;
        setProfile(p);
        setName(p?.name ?? "");
        setUsername(p?.username ?? "");
        setBio(p?.bio ?? "");
        setLocation(p?.location ?? "");
        setPhone(p?.phone ?? "");
        setGender((p?.gender as any) ?? "Male");
      }
      setLoading(false);
    };
    fetchProfile();
  }, [user?.id]);

  const openEdit = () => setEditVisible(true);

  const saveChanges = async () => {
    if (!user?.id) return;
    try {
      setSaving(true);
      const payload = { name, username, bio, location, phone, gender };
      // ⬇️ ahora actualiza vía AuthContext
      await updateProfile(payload);
      // reflejar en UI local
      setProfile(prev => prev ? { ...prev, ...payload } as Profile : prev);
      setEditVisible(false);
      Alert.alert("Listo", "Perfil actualizado.");
    } catch (e: any) {
      console.error(e);
      Alert.alert("Error", e?.message ?? "No se pudo guardar.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator />
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Avatar */}
      <View style={styles.avatarWrap}>
        <FontAwesome name="user-circle-o" size={110} color="#B2D3C2" />
      </View>

      {/* Username */}
      <Text style={styles.usernameText}>
        {profile?.username ? `@${profile.username}` : "@user"}
      </Text>

      {/* Nombre */}
      <Text style={styles.nameText}>
        {profile?.name ?? ""}
      </Text>

      {/* Botón Editar */}
      <TouchableOpacity style={styles.editBtn} onPress={openEdit} activeOpacity={0.9}>
        <Text style={styles.editBtnText}>Editar datos personales</Text>
      </TouchableOpacity>

      {/* Modal de edición */}
      <Modal animationType="slide" transparent visible={editVisible} onRequestClose={() => setEditVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Editar perfil</Text>

            {/* Name */}
            <View style={styles.field}>
              <Text style={styles.label}>Name</Text>
              <TextInput
                style={styles.input}
                value={name}
                onChangeText={setName}
                placeholder="Your name"
                placeholderTextColor="#aaa"
              />
            </View>

            {/* Username */}
            <View style={styles.field}>
              <Text style={styles.label}>Username</Text>
              <TextInput
                style={styles.input}
                value={username}
                onChangeText={setUsername}
                autoCapitalize="none"
                placeholder="yourusername"
                placeholderTextColor="#aaa"
              />
            </View>

            {/* Bio */}
            <View style={styles.field}>
              <Text style={styles.label}>Bio</Text>
              <TextInput
                style={[styles.input, styles.inputMultiline]}
                value={bio}
                onChangeText={setBio}
                placeholder="A little about you"
                placeholderTextColor="#aaa"
                multiline
                numberOfLines={3}
              />
            </View>

            {/* Location */}
            <View style={styles.field}>
              <Text style={styles.label}>Location</Text>
              <TextInput
                style={styles.input}
                value={location}
                onChangeText={setLocation}
                placeholder="City, Country"
                placeholderTextColor="#aaa"
              />
            </View>

            {/* Phone */}
            <View style={styles.field}>
              <Text style={styles.label}>Phone</Text>
              <TextInput
                style={styles.input}
                value={phone}
                onChangeText={setPhone}
                keyboardType="phone-pad"
                placeholder="+57 300 000 0000"
                placeholderTextColor="#aaa"
              />
            </View>

            {/* Gender (2 opciones) */}
            <View style={styles.field}>
              <Text style={styles.label}>Gender</Text>
              <View style={styles.genderRow}>
                <TouchableOpacity
                  style={[styles.genderChip, gender === "Male" && styles.genderChipActive]}
                  onPress={() => setGender("Male")}
                >
                  <Text style={[styles.genderText, gender === "Male" && styles.genderTextActive]}>Male</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.genderChip, gender === "Female" && styles.genderChipActive]}
                  onPress={() => setGender("Female")}
                >
                  <Text style={[styles.genderText, gender === "Female" && styles.genderTextActive]}>Female</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Botones */}
            <View style={styles.actionsRow}>
              <TouchableOpacity style={styles.cancelBtn} onPress={() => setEditVisible(false)} disabled={saving}>
                <Text style={styles.cancelText}>Cancelar</Text>
              </TouchableOpacity>

              <TouchableOpacity style={[styles.saveBtn, saving && { opacity: 0.6 }]} onPress={saveChanges} disabled={saving}>
                {saving ? <ActivityIndicator /> : <Text style={styles.saveText}>Guardar</Text>}
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container:{ 
    paddingTop: 40, 
    paddingBottom: 60, 
    alignItems: "center", 
    backgroundColor: "#151E3D", 
    minHeight: "100%" 
  },

  center:{ 
    flex: 1, 
    alignItems: "center", 
    justifyContent: "center", 
    backgroundColor: "#151E3D" 
  },

  avatarWrap:{ 
    marginTop: 10, 
    marginBottom: 10, 
    alignItems: "center", 
    justifyContent: "center" 
  },

  usernameText:{ 
    color: "#B2D3C2", 
    fontSize: 20, 
    fontWeight: "600", 
    marginTop: 8 
  },

  nameText:{ 
    color: "#eee", 
    fontSize: 16, 
    marginTop: 4, 
    opacity: 0.9 
  },

  editBtn:{ 
    marginTop: 20, 
    backgroundColor: "#241e34", 
    paddingVertical: 12, 
    paddingHorizontal: 18, 
    borderRadius: 14, 
    borderWidth: 1, 
    borderColor: "#B2D3C2" 
  },

  editBtnText:{ 
    color: "#B2D3C2", 
    fontSize: 14, 
    fontWeight: "600" 
  },

  modalOverlay:{ 
    flex: 1, 
    backgroundColor: "rgba(0,0,0,0.4)", 
    padding: 16, 
    justifyContent: "center" 
  },

  modalCard:{ 
    backgroundColor: "#1b1740", 
    borderRadius: 16, 
    padding: 16, 
    borderWidth: 1, 
    borderColor: "#363159" 
  },

  modalTitle:{ 
    color: "#fff", 
    fontSize: 18, 
    fontWeight: "700", 
    marginBottom: 10 
  },

  field:{ 
    marginTop: 10 
  },

  label:{ 
    color: "#B2D3C2", 
    fontSize: 12, 
    marginBottom: 6 
  },

  input:{ 
    backgroundColor: "#241e34", 
    borderRadius: 10, 
    paddingHorizontal: 12, 
    paddingVertical: 10, 
    color: "#fff", 
    borderWidth: 1, 
    borderColor: "#3a3553" 
  },

  inputMultiline:{ 
    textAlignVertical: "top" 
  },

  genderRow:{ 
    flexDirection: "row", 
    gap: 10 
  },

  genderChip:{ 
    paddingVertical: 8, 
    paddingHorizontal: 14, 
    borderRadius: 999, 
    borderWidth: 1, 
    borderColor: "#3a3553", 
    backgroundColor: "#241e34" 
  },

  genderChipActive:{ 
    borderColor: "#B2D3C2", 
    backgroundColor: "#2b2544" 
  },

  genderText:{ 
    color: "#bbb", 
    fontSize: 12, 
    fontWeight: "600" 
  },

  genderTextActive:{ 
    color: "#B2D3C2" 
  },

  actionsRow:{ 
    flexDirection: "row", 
    justifyContent: "flex-end", 
    gap: 10, 
    marginTop: 18 
  },

  cancelBtn:{ 
    paddingVertical: 10, 
    paddingHorizontal: 16, 
    borderRadius: 10, 
    backgroundColor: "#2a2647", 
    borderWidth: 1, 
    borderColor: "#3a3553" 
  },

  cancelText:{ 
    color: "#ddd", 
    fontWeight: "600" 
  },

  saveBtn:{ 
    paddingVertical: 10, 
    paddingHorizontal: 16, 
    borderRadius: 10, 
    backgroundColor: "#191533ff" 
  },

  saveText:{ 
    color: "#fff", 
    fontWeight: "700" 
  },
});
