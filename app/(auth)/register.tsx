// register.tsx
import { AuthContext } from '@/contexts/AuthContext';
import { FontAwesome5 } from '@expo/vector-icons';
import Feather from '@expo/vector-icons/Feather';
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useContext, useState } from 'react';
import { ActivityIndicator, Alert, Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function App() {
  const router = useRouter();
  const { register, isLoading } = useContext(AuthContext);

  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [accepted, setAccepted] = useState(false);

  const handleSignUp = async () => {
    try {
      if (!name || !username || !email || !password) {
        Alert.alert("Campos vacíos", "Ingresa nombre, usuario, email y contraseña.");
        return;
      }
      await register({ name, username, email, password });
      Alert.alert("¡Cuenta creada!", "Tu perfil fue guardado.");
      router.navigate('../login');
    } catch (err: any) {
      Alert.alert("No se pudo registrar", err?.message ?? "Intenta de nuevo.");
    }
  };

  return (
    <LinearGradient colors={['#16132eff', '#020205ff']} style={styles.gradient} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}>
      <View style={styles.container}>

        <Image source={require('../../assets/images/logo.png')} style={styles.logo} />

        {/* Name */}
        <View style={styles.inputContainer}>
          <Feather name="user" size={15} color="#ccc" />
          <TextInput
            style={styles.textInput}
            placeholder=" Name"
            placeholderTextColor="#ccc"
            autoCapitalize="words"
            value={name}
            onChangeText={setName}
          />
        </View>

        {/* Username */}
        <View style={styles.inputContainer}>
          <Feather name="at-sign" size={15} color="#ccc" />
          <TextInput
            style={styles.textInput}
            placeholder=" Username"
            placeholderTextColor="#ccc"
            autoCapitalize="none"
            value={username}
            onChangeText={setUsername}
          />
        </View>

        {/* Email */}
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

        {/* Password */}
        <View style={styles.inputContainer}>
          <Feather name="lock" size={15} color="#ccc" />
          <TextInput
            style={styles.textInput}
            placeholder=" Password"
            placeholderTextColor="#ccc"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
        </View>

        {/* Checkbox visual (no bloquea) */}
        <TouchableOpacity
          style={styles.termsRow}
          onPress={() => setAccepted(!accepted)}
          activeOpacity={0.8}
          accessibilityRole="checkbox"
          accessibilityState={{ checked: accepted }}
        >
          <View style={[styles.checkboxBox, accepted && styles.checkboxBoxChecked]}>
            {accepted && <Feather name="check" size={14} color="#0f0" />}
          </View>
          <Text style={styles.termsLabel}>ACCEPT TERMS AND CONDITIONS</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.buttonLogin, isLoading && { opacity: 0.6 }]}
          onPress={handleSignUp}
          disabled={isLoading}
        >
          {isLoading ? <ActivityIndicator /> : <Text style={styles.textB}>Sign Up</Text>}
        </TouchableOpacity>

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
    paddingTop: 160 
  },

  logo:{ 
    width: 200, 
    height: 200, 
    borderRadius: 
    20 
  },

  inputContainer:{ 
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: '#232647c9', 
    borderRadius: 20, 
    height: 40, 
    width: '75%', 
    marginTop: 10, 
    paddingHorizontal: 10 
  },

  textInput:{ 
    flex: 1, 
    color: 'white', 
    backgroundColor: 'transparent', 
    borderWidth: 0, 
    textAlign: 'left', 
    fontSize: 16 
  },

  termsRow:{ 
    flexDirection:'row', 
    alignItems:'center', 
    width:'60%', 
    marginTop:18, 
    gap:10 
  },
  
  checkboxBox:{ 
    width:18, 
    height:18, 
    borderRadius:4, 
    borderWidth:1, 
    borderColor:'#6c6a86', 
    backgroundColor:'transparent', 
    alignItems:'center', 
    justifyContent:'center' 
  },

  checkboxBoxChecked:{ 
    backgroundColor:'#1d1c33', 
    borderColor:'#8e89ff' 
  },

  termsLabel:{ 
    color:'#ccc', 
    fontSize:12, 
    flexShrink:1 
  },

  buttonLogin:{ 
    marginTop:20, 
    width:'60%', 
    borderRadius:30, 
    height:45, 
    alignItems:'center', 
    justifyContent:'center', 
    backgroundColor:'#191533ff' 
  },

  textB:{ 
    color:'white', 
    textAlign:'center', 
    fontSize:20, 
    fontWeight:'bold' 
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
  }

});
