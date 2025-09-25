import { useRouter } from "expo-router";
import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View, Alert, ActivityIndicator } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Feather from '@expo/vector-icons/Feather';
import { useContext, useState } from 'react';
import { AuthContext } from '@/contexts/AuthContext';

export default function ResetPassword() {

  // Navigation
  const router = useRouter();
  const { resetPassword, isLoading } = useContext(AuthContext);

  // State for email input
  const [email, setEmail] = useState('');

  // Function to handle sending reset link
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
      colors={['#242841ff', '#08080fff']}
      style={styles.gradient}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >

      <View style={styles.container}>

        {/* Logo */}
        <Image
          source={require('../../assets/images/logo.png')}
          style={styles.logo}
        />

        {/* Email Input */}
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

        {/* Send Button */}
        <TouchableOpacity
            style={[styles.buttonLogin, isLoading && { opacity: 0.6 }]}
            onPress={handleSend}
            disabled={isLoading}
          >
            <LinearGradient
              colors={['#181629a2', '#2a2e4788']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={StyleSheet.absoluteFillObject}
            />
            {isLoading ? (
              <ActivityIndicator color="#ccc" />
            ) : (
              <Text style={styles.textB}>Sing Up</Text>
            )}
        </TouchableOpacity>

        {/* Back to Login Link */}
        <TouchableOpacity onPress={() => router.navigate('/login')}>
          <Text style={styles.signUpText}>Back to login</Text>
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
    paddingTop: 140 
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
    backgroundColor: '#282c4b46', 
    borderRadius: 50, 
    height: 45, 
    width: '75%', 
    marginTop: 10, 
    paddingHorizontal: 10,
    borderWidth: 0.6,
    borderColor: '#ccc',
  },

  inputIcon:{ 
    width: 24, 
    height: 24, 
    marginRight: 8, 
    tintColor: '#ccc' 
  },

  buttonLogin:{ 
    marginTop: 20, 
    width: '60%', 
    borderRadius: 30,
    overflow: 'hidden', 
    height: 45, 
    alignItems: 'center', 
    justifyContent: 'center', 
    backgroundColor: 'rgba(44, 42, 77, 0.8)',
    borderWidth: 0.6,
    borderColor: '#ccc',
  },

  textB:{ 
    color: '#ccc', 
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
    color: '#ccc', 
    marginTop: 16, 
    fontSize: 12, 
    textDecorationLine: 'underline',
    top: 10
  }
});
