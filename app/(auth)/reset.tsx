import AntDesign from '@expo/vector-icons/AntDesign';
import { useRouter } from "expo-router";
import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View, Alert, ActivityIndicator } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Feather from '@expo/vector-icons/Feather';
import { useContext, useState } from 'react';
import { AuthContext } from '@/contexts/AuthContext';
import {FontAwesome5} from '@expo/vector-icons';

export default function ResetPassword() {
  const router = useRouter();
  const { resetPassword, isLoading } = useContext(AuthContext);

  const [email, setEmail] = useState('');

  const handleSend = async () => {
    try {
      if (!email) {
        Alert.alert("Ingresa tu email", "Necesitamos tu correo para enviarte el enlace.");
        return;
      }
      await resetPassword(email);
      Alert.alert(
        "Enlace enviado",
        "Revisa tu correo y sigue las instrucciones para cambiar la contraseña."
      );
      router.dismissAll();
    } catch (err: any) {
      Alert.alert("No se pudo enviar", err?.message ?? "Intenta de nuevo.");
    }
  };

  return (
    <LinearGradient
      colors={['#16132eff', '#020205ff']}
      style={styles.gradient}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <View style={styles.container}>
        <Image
          source={require('../../assets/images/logo.png')}
          style={styles.logo}
        />

        <TouchableOpacity style={styles.arrowContainer} onPress={() => router.dismissAll()}>
          <FontAwesome5 name="leftArrow" size={28} color="white" />
        </TouchableOpacity>

        <View style={styles.inputContainer}>
          <Feather name="mail" size={15} color="#ccc" />
          <TextInput
            style={styles.textInput}
            placeholder=" Email"
            placeholderTextColor="#ccc"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
          />
        </View>

        <TouchableOpacity
          style={[styles.buttonLogin, isLoading && { opacity: 0.6 }]}
          onPress={handleSend}
          disabled={isLoading}
        >
          {isLoading ? <ActivityIndicator /> : <Text style={styles.textB}>Send</Text>}
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.navigate('/register')}>
                  <Text style={styles.signUpText}>You don't have an account? Sign Up</Text>
        </TouchableOpacity>

      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient:{ 
    flex: 1 
  },

  container:{ 
    flex: 1, 
    alignItems: "center", 
    paddingTop: 160 
  },

  textInput:{ 
    flex: 1, 
    color: 'white', 
    backgroundColor: 'transparent', 
    borderWidth: 0, 
    textAlign: 'left', 
    fontSize: 16 
  },

  logo:{ 
    width: 200, 
    height: 200, 
    borderRadius: 20 
  },

  inputContainer:{ 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: '#1d1c338e', borderRadius: 20, height: 40, width: '75%', marginTop: 10, paddingHorizontal: 10 },
  inputIcon:{ 
    width: 24, 
    height: 24, 
    marginRight: 8, 
    tintColor: '#fff' 
  },

  buttonLogin:{ 
    marginTop: 20, 
    width: '60%', 
    borderRadius: 20, 
    overflow: 'hidden', 
    height: 40, 
    alignItems: 'center', 
    justifyContent: 'center', 
    backgroundColor: '#191533ff' 
  },

  textB:{ 
    color: 'white', 
    textAlign: 'center', 
    fontSize: 20, 
    fontWeight: 'bold' 
  },

  arrowContainer:{ 
    position: 'absolute', 
    top: 40, 
    left: 20, 
    zIndex: 10, 
    padding: 8 
  },

  signUpText:{ 
    color: '#B2D3C2', 
    marginTop: 16, 
    fontSize: 12, 
    textDecorationLine: 'underline' 
  }
});
