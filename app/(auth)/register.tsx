import { AuthContext } from '@/contexts/AuthContext';
import Feather from '@expo/vector-icons/Feather';
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useContext, useState } from 'react';
import { ActivityIndicator, Alert, Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function App() {

  // Navigation
  const router = useRouter();
  const { register, isLoading } = useContext(AuthContext);

  // States for input field
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [accepted, setAccepted] = useState(false);

  // Helper: inline error (red text)
  const allFilled = !!name && !!username && !!email && !!password && !!confirm;
  const passwordsMatch = password === confirm;
  const canSubmit = allFilled && passwordsMatch && accepted && !isLoading;

  let formError = '';
  if (!allFilled) formError = '';
  else if (!passwordsMatch) formError = 'Passwords do not match.';
  else if (!accepted) formError = 'Please accept the Terms and Conditions.';

  // Function to handle sign up
  const handleSignUp = async () => {
    if (!canSubmit) return; // safety: button ya viene desactivado
    try {
      await register({ name, username, email, password });
      Alert.alert("Account created!", "Your profile has been saved.");
      router.navigate('../login');
    } catch (err: any) {
      // Error real del backend -> alert
      Alert.alert("Could not register", err?.message ?? "Please try again.");
    }
  };

  return (
    <LinearGradient colors={['#242841ff', '#08080fff']} 
        style={styles.gradient} 
        start={{ x: 0, y: 0 }} 
        end={{ x: 1, y: 1 }}>
      <View style={styles.container}>

        {/* Logo */}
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
            returnKeyType="next"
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
            returnKeyType="next"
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
            returnKeyType="next"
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
            returnKeyType="next"
          />
        </View>

        {/* Confirm Password */}
        <View style={styles.inputContainer}>
          <Feather name="lock" size={15} color="#ccc" />
          <TextInput
            style={styles.textInput}
            placeholder=" Confirm password"
            placeholderTextColor="#ccc"
            secureTextEntry
            value={confirm}
            onChangeText={setConfirm}
            returnKeyType="done"
            onSubmitEditing={handleSignUp}
          />
        </View>

        {/* Inline error helper (red text) */}
        {!!formError && (
          <Text style={styles.errorText} accessibilityLiveRegion="polite">
            {formError}
          </Text>
        )}

        {/* Checkbox de términos: ahora sí bloquea el botón si no está aceptado */}
        <TouchableOpacity
          style={styles.termsRow}
          onPress={() => {}}
          activeOpacity={1}
          accessibilityRole="checkbox"
          accessibilityState={{ checked: accepted }}
        >
          <TouchableOpacity
            onPress={() => setAccepted(!accepted)}
            style={[styles.checkboxBox, accepted && styles.checkboxBoxChecked]}
            activeOpacity={0.8}
          >
            {accepted && <Feather name="check" size={14} color="rgba(94, 255, 234, 1)" />}
          </TouchableOpacity>
          <Text style={styles.termsLabel}>ACCEPT TERMS AND CONDITIONS</Text>
        </TouchableOpacity>

        {/* Sign Up Button */}
        <TouchableOpacity
            style={[styles.buttonLogin, (!canSubmit) && { opacity: 0.6 }]}
            onPress={handleSignUp}
            disabled={!canSubmit}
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
              <Text style={styles.textB}>Sign Up</Text>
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

  textInput:{ 
    flex: 1, 
    color: 'white', 
    backgroundColor: 'transparent', 
    borderWidth: 0, 
    textAlign: 'left', 
    fontSize: 16 
  },

  errorText: {
    width: '75%',
    color: '#ff6b6b',
    marginTop: 6,
    fontSize: 12,
    textAlign: 'left',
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
    borderColor:'#6c6a86c2', 
    backgroundColor:'transparent', 
    alignItems:'center', 
    justifyContent:'center' 
  },

  checkboxBoxChecked:{ 
    backgroundColor:'#1d1c33', 
    borderColor:'#abbdf0ff' 
  },

  termsLabel:{ 
    color:'#ccc', 
    fontSize:12, 
    flexShrink:1 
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
    top: 10,
    textDecorationLine: 'underline',
  }
  
});
