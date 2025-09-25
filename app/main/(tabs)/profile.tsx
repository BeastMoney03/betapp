import { useContext, useEffect, useRef, useState } from "react";
import { ActivityIndicator, Alert, Image, Modal, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { CameraView, useCameraPermissions } from "expo-camera";
import * as ImagePicker from "expo-image-picker";
import { router } from "expo-router";

import { AuthContext } from "@/contexts/AuthContext";
import { ProfileContext } from "@/contexts/profileContext";

export default function ProfileScreen() {
  const { logout } = useContext(AuthContext) as any;
  const { profile, isLoading, isSaving, refreshProfile, updateProfile, uploadAvatarFromBase64} = useContext(ProfileContext);

  const [editVisible, setEditVisible] = useState(false);
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [bio, setBio] = useState("");
  const [location, setLocation] = useState("");
  const [phone, setPhone] = useState("");
  const [gender, setGender] = useState<"Male" | "Female">("Male");

  const [avatarUri, setAvatarUri] = useState<string | null>(null);
  const [avatarBase64, setAvatarBase64] = useState<string | null>(null);

  const [cameraVisible, setCameraVisible] = useState(false);
  const [cameraType, setCameraType] = useState<"front" | "back">("front");
  const [cameraPermission, requestCameraPermission] = useCameraPermissions();
  const cameraRef = useRef<any>(null);

  useEffect(() => {
    if (!profile) return;
    setName(profile.name ?? "");
    setUsername(profile.username ?? "");
    setBio(profile.bio ?? "");
    setLocation(profile.location ?? "");
    setPhone(profile.phone ?? "");
    setGender((profile.gender as any) ?? "Male");
  }, [profile]);

  const handleLogout = () => {
    Alert.alert("Cerrar sesión", "¿Seguro que quieres salir?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Sí, cerrar sesión",
        style: "destructive",
        onPress: async () => {
          try {
            await logout();
            router.replace("/login");
          } catch (e: any) {
            Alert.alert("Error", e?.message ?? "No se pudo cerrar sesión.");
          }
        },
      },
    ]);
  };

  const openEdit = async () => {
    try { await refreshProfile(); } catch {}
    setEditVisible(true);
  };

  const pickFromGallery = async () => {
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (perm.status !== "granted") {
      Alert.alert("Permisos", "Autoriza el acceso a tu galería.");
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.9,
      base64: true,
    });
    if (!result.canceled) {
      const asset = result.assets[0];
      setAvatarUri(asset.uri);
      setAvatarBase64(asset.base64 ?? null);
    }
  };

  const openCamera = async () => {
    const res = await requestCameraPermission();
    const granted = res?.granted ?? cameraPermission?.granted;
    if (!granted) {
      Alert.alert("Permisos", "Autoriza el uso de la cámara.");
      return;
    }
    setCameraVisible(true);
  };

  const takePhoto = async () => {
    try {
      const photo = await cameraRef.current?.takePictureAsync({
        quality: 0.9,
        base64: true,
        skipProcessing: true,
      });
      if (photo?.uri) {
        setAvatarUri(photo.uri);
        setAvatarBase64(photo.base64 ?? null);
        setCameraVisible(false);
      }
    } catch {
      Alert.alert("Error", "No se pudo tomar la foto.");
    }
  };

  const saveChanges = async () => {
  try {
    let avatarUrlToSave: string | null = null;

    if (avatarBase64) {
      avatarUrlToSave = await uploadAvatarFromBase64(avatarBase64, avatarUri);
    }

    const payload: any = { name, username, bio, location, phone, gender };

    if (avatarUrlToSave) {
      const versionedUrl = `${avatarUrlToSave}${avatarUrlToSave.includes("?") ? "&" : "?"}v=${Date.now()}`;
      payload.avatar_url = versionedUrl;
    }

    await updateProfile(payload);

    setAvatarBase64(null);
    setAvatarUri(null);
    await refreshProfile();

    setEditVisible(false);
    Alert.alert("Listo", "Perfil actualizado.");
  } catch (e: any) {
    Alert.alert("Error", e?.message ?? "No se pudo guardar.");
  }
};


  if (isLoading && !profile) {
    return (
      <View style={styles.center}>
        <ActivityIndicator />
      </View>
    );
  }

  const avatarPreview = (() => {
    if (avatarUri) return avatarUri;
    if (profile?.avatar_url) return profile.avatar_url;
    return null;
  })();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
        <MaterialCommunityIcons name="logout" size={26} color="#1a1d33ff" />
      </TouchableOpacity>

      {/* Cabecera */}
      <View style={styles.headerRow}>
        {avatarPreview ? (
          <Image key={avatarPreview} source={{ uri: avatarPreview }} style={styles.avatarImageLarge} />
        ) : (
          <FontAwesome name="user-circle-o" size={140} color="#1a1d33ff" />
        )}

        <View style={styles.infoSection}>
          <Text style={styles.usernameText}>
            {profile?.username ? `@${profile.username}` : "@user"}
          </Text>
          <Text style={styles.nameText}>{profile?.name ?? ""}</Text>
          <Text style={styles.bioText}>{profile?.bio ?? "Sin biografía"}</Text>
        </View>

        <TouchableOpacity style={styles.editIconBtn} onPress={openEdit}>
          <FontAwesome name="pencil" size={22} color="#1a1d33ff" />
        </TouchableOpacity>
      </View>

      {/* Modal editar */}
      <Modal
        animationType="slide"
        transparent
        visible={editVisible}
        onRequestClose={() => setEditVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Editar perfil</Text>

            <View style={styles.avatarEditRow}>
              {avatarPreview ? (
                <Image source={{ uri: avatarPreview }} style={styles.avatarImageLarge} />
              ) : (
                <FontAwesome name="user-circle-o" size={100} color="#1a1d33ff" />
              )}
              <View>
                <TouchableOpacity style={styles.avatarBtn} onPress={pickFromGallery}>
                  <Text style={styles.avatarBtnText}>Galería</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.avatarBtn} onPress={openCamera}>
                  <Text style={styles.avatarBtnText}>Cámara</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Inputs */}
            <View style={styles.field}>
              <Text style={styles.label}>Name</Text>
              <TextInput
                style={styles.input}
                value={name}
                onChangeText={setName}
                placeholder="Your name"
                placeholderTextColor="#999"
              />
            </View>
            <View style={styles.field}>
              <Text style={styles.label}>Username</Text>
              <TextInput
                style={styles.input}
                value={username}
                onChangeText={setUsername}
                autoCapitalize="none"
                placeholder="yourusername"
                placeholderTextColor="#999"
              />
            </View>
            <View style={styles.field}>
              <Text style={styles.label}>Bio</Text>
              <TextInput
                style={styles.input}
                value={bio}
                onChangeText={setBio}
                placeholder="A little about you"
                placeholderTextColor="#999"
              />
            </View>
            <View style={styles.field}>
              <Text style={styles.label}>Location</Text>
              <TextInput
                style={styles.input}
                value={location}
                onChangeText={setLocation}
                placeholder="City, Country"
                placeholderTextColor="#999"
              />
            </View>
            <View style={styles.field}>
              <Text style={styles.label}>Phone</Text>
              <TextInput
                style={styles.input}
                value={phone}
                onChangeText={setPhone}
                keyboardType="phone-pad"
                placeholder="+57 300 000 0000"
                placeholderTextColor="#999"
              />
            </View>

            {/* Gender */}
            <View style={styles.field}>
              <Text style={styles.label}>Gender</Text>
              <View style={styles.genderRow}>
                <TouchableOpacity
                  style={[styles.genderChip, gender === "Male" && styles.genderChipActive]}
                  onPress={() => setGender("Male")}
                >
                  <Text style={[styles.genderText, gender === "Male" && styles.genderTextActive]}>
                    Male
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.genderChip, gender === "Female" && styles.genderChipActive]}
                  onPress={() => setGender("Female")}
                >
                  <Text style={[styles.genderText, gender === "Female" && styles.genderTextActive]}>
                    Female
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.actionsRow}>
              <TouchableOpacity
                style={styles.cancelBtn}
                onPress={() => setEditVisible(false)}
                disabled={isSaving}
              >
                <Text style={styles.cancelText}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.saveBtn, isSaving && { opacity: 0.6 }]}
                onPress={saveChanges}
                disabled={isSaving}
              >
                {isSaving ? <ActivityIndicator /> : <Text style={styles.saveText}>Guardar</Text>}
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Cámara */}
      <Modal
        visible={cameraVisible}
        animationType="slide"
        onRequestClose={() => setCameraVisible(false)}
      >
        <View style={styles.cameraContainer}>
          <CameraView ref={cameraRef} style={StyleSheet.absoluteFill} facing={cameraType} />
          <View style={styles.cameraTopBar}>
            <TouchableOpacity onPress={() => setCameraVisible(false)} style={styles.topBtn}>
              <Text style={styles.topBtnText}>Cerrar</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setCameraType((t) => (t === "front" ? "back" : "front"))}
              style={styles.topBtn}
            >
              <Text style={styles.topBtnText}>Voltear</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.cameraBottomBar}>
            <TouchableOpacity onPress={takePhoto} style={styles.shutterBtn} />
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 100,
    paddingBottom: 60,
    backgroundColor: "#fff",
    minHeight: "100%",
  },
  center: { flex: 1, alignItems: "center", justifyContent: "center" },

  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  avatarImageLarge: {
    width: 120,
    height: 120,
    borderRadius: 999,
    borderWidth: 2,
    borderColor: "#1a1d33ff",
  },
  infoSection: { flex: 1, marginLeft: 16 },
  usernameText: { color: "#1a1d33ff", fontSize: 20, fontWeight: "700" },
  nameText: { color: "#1a1d33ff", fontSize: 16, marginTop: 4 },
  bioText: { color: "#1a1d33ff", fontSize: 14, marginTop: 6, opacity: 0.9 },
  editIconBtn: {
    marginLeft: 12,
    padding: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "#1a1d33ff",
  },

  // Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    padding: 16,
    justifyContent: "center",
  },
  modalCard: { backgroundColor: "#fff", borderRadius: 20, padding: 20 },
  modalTitle: { color: "#1a1d33ff", fontSize: 18, fontWeight: "700", marginBottom: 16 },
  avatarEditRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
    gap: 14,
  },
  avatarBtn: {
    backgroundColor: "#1a1d33ff",
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 999,
    marginVertical: 4,
  },
  avatarBtnText: { color: "#fff", fontWeight: "600" },

  field: { marginTop: 10 },
  label: { color: "#1a1d33ff", fontSize: 12, marginBottom: 6 },
  input: {
    backgroundColor: "#f2f2f2",
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 10,
    color: "#000",
    borderWidth: 1,
    borderColor: "#ddd",
  },

  genderRow: { flexDirection: "row", gap: 10, marginTop: 2 },
  genderChip: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "#aaa",
    backgroundColor: "#f2f2f2",
  },
  genderChipActive: { borderColor: "#1a1d33ff", backgroundColor: "#1a1d33ff" },
  genderText: { color: "#555", fontSize: 12, fontWeight: "600" },
  genderTextActive: { color: "#fff" },

  actionsRow: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 10,
    marginTop: 18,
  },
  cancelBtn: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 999,
    backgroundColor: "#ddd",
  },
  cancelText: { color: "#333", fontWeight: "600" },
  saveBtn: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 999,
    backgroundColor: "#1a1d33ff",
  },
  saveText: { color: "#fff", fontWeight: "700" },

  // Cámara
  cameraContainer: { flex: 1, backgroundColor: "#000" },
  cameraTopBar: {
    position: "absolute",
    top: 40,
    left: 20,
    right: 20,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  topBtn: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    backgroundColor: "rgba(0,0,0,0.5)",
    borderRadius: 999,
  },
  topBtnText: { color: "#fff", fontWeight: "700" },
  cameraBottomBar: {
    position: "absolute",
    bottom: 40,
    left: 0,
    right: 0,
    alignItems: "center",
    justifyContent: "center",
  },
  shutterBtn: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: "#fff",
    borderWidth: 6,
    borderColor: "rgba(255,255,255,0.6)",
  },

  logoutBtn: { position: "absolute", top: 43, right: 20, zIndex: 10 },
});
